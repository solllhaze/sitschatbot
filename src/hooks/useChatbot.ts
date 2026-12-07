import { useCallback, useMemo, useRef, useState } from 'react';
import {
  useActiveConversation,
  useConversations,
  useUser,
} from '@botpress/webchat';
import { mapBotpressMessage } from '../services/botpressMapper';
import { createChatbotEngine } from '../services/chatbotService';
import type { ChatMessageItem, StudentProfile } from '../types/chatbot';

export const BOTPRESS_BOT_ID =
  import.meta.env.VITE_BOTPRESS_BOT_ID?.trim() ?? '';

export const BOTPRESS_BASE_URL =
  import.meta.env.VITE_BOTPRESS_BASE_URL?.trim() ||
  'https://vdk-viber-runtime-prod.bot.botpress.host';

export const isBotpressVibeConfigured = Boolean(
  BOTPRESS_BOT_ID && BOTPRESS_BOT_ID !== 'YOUR_BOTPRESS_BOT_ID'
);

export const BOTPRESS_CLIENT_ID =
  import.meta.env.VITE_BOTPRESS_CLIENT_ID?.trim() ?? '';

export const isBotpressConfigured = Boolean(
  BOTPRESS_CLIENT_ID && BOTPRESS_CLIENT_ID !== 'YOUR_BOTPRESS_CLIENT_ID'
);

const WELCOME_MESSAGE_TEXT =
  "Hi there! 👋 I'm **Solair**, your SITS assistant. I can help you with membership, activities, clearance requirements, and other organization-related questions. What would you like to know today?";

function formatTime(date: Date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createInitialWelcomeMessage(): ChatMessageItem {
  return {
    id: 'welcome-msg',
    role: 'assistant',
    content: WELCOME_MESSAGE_TEXT,
    timestamp: formatTime(),
    followUpQuestions: [
      'How do I become a SITS member?',
      'What are the membership fees?',
      'Who are the current SITS officers?',
    ],
  };
}

/**
 * Live Botpress Webchat hook backed by `<WebchatProvider>`.
 */
export function useBotpressChatbot(studentProfile?: StudentProfile) {
  const {
    messages: rawMessages,
    sendMessage: bpSendMessage,
    isTyping,
    isAwaitingResponse,
    error: bpError,
  } = useActiveConversation();
  const { openConversation } = useConversations();
  const { userCredentials } = useUser();

  const [isSending, setIsSending] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [localErrorMessages, setLocalErrorMessages] = useState<ChatMessageItem[]>([]);

  const mappedMessages = useMemo(() => {
    const converted = rawMessages
      .map((msg) => mapBotpressMessage(msg, userCredentials?.userId))
      .filter((msg): msg is ChatMessageItem => msg !== null);

    if (converted.length === 0 && showWelcome) {
      return [createInitialWelcomeMessage(), ...localErrorMessages];
    }

    return [...converted, ...localErrorMessages];
  }, [rawMessages, userCredentials?.userId, showWelcome, localErrorMessages]);

  const isLoading = isSending || isTyping || isAwaitingResponse;

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || isLoading) return;

      setLastFailedPrompt(null);
      setLocalErrorMessages([]);
      setIsSending(true);

      try {
        const metadata = studentProfile
          ? {
              campus: studentProfile.campus,
              program: studentProfile.program,
              yearLevel: studentProfile.yearLevel,
              membershipStatus: studentProfile.membershipStatus,
            }
          : undefined;

        await bpSendMessage({ type: 'text', text }, metadata);
      } catch {
        setLastFailedPrompt(text);
        setLocalErrorMessages([
          {
            id: `error-${Date.now()}`,
            role: 'assistant',
            content:
              'Sorry, something went wrong sending your message to Botpress. Please try again.',
            timestamp: formatTime(),
            isError: true,
          },
        ]);
      } finally {
        setIsSending(false);
      }
    },
    [bpSendMessage, isLoading, studentProfile]
  );

  const retryLastFailed = useCallback(async () => {
    if (!lastFailedPrompt || isLoading) return;
    const promptToRetry = lastFailedPrompt;
    setLocalErrorMessages([]);
    setLastFailedPrompt(null);
    await sendMessage(promptToRetry);
  }, [lastFailedPrompt, isLoading, sendMessage]);

  const clearConversation = useCallback(async () => {
    setLastFailedPrompt(null);
    setLocalErrorMessages([]);
    setShowWelcome(true);
    openConversation();
  }, [openConversation]);

  const startEmptyConversation = useCallback(async () => {
    setLastFailedPrompt(null);
    setLocalErrorMessages([]);
    setShowWelcome(false);
    openConversation();
  }, [openConversation]);

  return {
    messages: mappedMessages,
    isLoading,
    error: bpError?.message ?? null,
    sendMessage,
    retryLastFailed,
    clearConversation,
    startEmptyConversation,
  };
}

/**
 * Local UI preview fallback used when `VITE_BOTPRESS_CLIENT_ID` is not configured.
 */
export function useChatbot(studentProfile?: StudentProfile) {
  const engine = useMemo(() => createChatbotEngine(), []);
  const sessionIdRef = useRef<string>(`sits-session-${Date.now()}`);

  const [messages, setMessages] = useState<ChatMessageItem[]>([
    createInitialWelcomeMessage(),
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || isLoading) return;

      setError(null);
      setLastFailedPrompt(null);

      const userMessage: ChatMessageItem = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: text,
        timestamp: formatTime(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      try {
        const response = await engine.sendMessage({
          message: text,
          history: messages,
          studentProfile,
          sessionId: sessionIdRef.current,
        });

        const assistantMessage: ChatMessageItem = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: response.text,
          timestamp: formatTime(),
          followUpQuestions: response.followUpQuestions,
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to reach Solair right now. Please try again.';
        setError(message);
        setLastFailedPrompt(text);

        const errorBubble: ChatMessageItem = {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content:
            'Sorry, something went wrong sending your message. Please try again.',
          timestamp: formatTime(),
          isError: true,
        };
        setMessages((prev) => [...prev, errorBubble]);
      } finally {
        setIsLoading(false);
      }
    },
    [engine, isLoading, messages, studentProfile]
  );

  const retryLastFailed = useCallback(async () => {
    if (!lastFailedPrompt || isLoading) return;
    const promptToRetry = lastFailedPrompt;
    setMessages((prev) => prev.filter((m) => !m.isError));
    setError(null);
    setLastFailedPrompt(null);
    await sendMessage(promptToRetry);
  }, [lastFailedPrompt, isLoading, sendMessage]);

  const clearConversation = useCallback(async () => {
    await engine.resetSession(sessionIdRef.current);
    sessionIdRef.current = `sits-session-${Date.now()}`;
    setError(null);
    setLastFailedPrompt(null);
    setMessages([createInitialWelcomeMessage()]);
  }, [engine]);

  const startEmptyConversation = useCallback(async () => {
    await engine.resetSession(sessionIdRef.current);
    sessionIdRef.current = `sits-session-${Date.now()}`;
    setError(null);
    setLastFailedPrompt(null);
    setMessages([]);
  }, [engine]);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    retryLastFailed,
    clearConversation,
    startEmptyConversation,
  };
}
