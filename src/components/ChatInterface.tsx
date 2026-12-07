import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Building2,
  CalendarDays,
  ClipboardCheck,
  Users,
  X,
} from 'lucide-react';
import type { ChatMessageItem } from '../types/chatbot';
import {
  DEFAULT_SUGGESTED_QUESTIONS,
  QUICK_ACTIONS,
} from '../data/uiPrompts';
import { AssistantAvatar } from './AssistantAvatar';
import { BotpressVibeEmbed } from './BotpressVibeEmbed';
import { ChatHeader } from './ChatHeader';
import { ChatMessage } from './ChatMessage';
import { MessageInput } from './MessageInput';
import { QuickActionCard } from './QuickActionCard';
import { SuggestedQuestions } from './SuggestedQuestions';

interface ChatInterfaceProps {
  messages: ChatMessageItem[];
  isLoading: boolean;
  onSendMessage: (message: string) => void;
  onClearChat: () => void;
  onRetry: () => void;
  isBotpressConfigured?: boolean;
  vibeConfig?: {
    botId: string;
    baseUrl: string;
  };
  vibeStorageKey?: string;
  pendingPrompt?: string | null;
  onPendingPromptConsumed?: () => void;
}

const CATEGORY_ICON_MAP = {
  membership: Users,
  activities: CalendarDays,
  clearance: ClipboardCheck,
  organization: Building2,
} as const;

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  isLoading,
  onSendMessage,
  onClearChat,
  onRetry,
  isBotpressConfigured = true,
  vibeConfig,
  vibeStorageKey,
  pendingPrompt,
  onPendingPromptConsumed,
}) => {
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const [isTopicsOpen, setIsTopicsOpen] = useState(false);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const latestAssistantId = [...messages]
    .reverse()
    .find((m) => m.role === 'assistant')?.id;

  const handleQuickPrompt = (question: string) => {
    setIsTopicsOpen(false);
    onSendMessage(question);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] lg:h-screen bg-[#F4F8FF] relative overflow-hidden">
      {/* Main Conversation Column */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {vibeConfig ? (
          <>
            <div className="xl:hidden sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#DCE8FB] px-4 h-12 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setIsTopicsOpen(true)}
                className="min-h-[34px] px-3 py-1.5 rounded-xl bg-[#EAF3FF] hover:bg-[#DCEBFF] text-[#1749B5] text-xs font-semibold flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8] whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Topics</span>
              </button>
            </div>
            <BotpressVibeEmbed
              key={vibeStorageKey}
              botId={vibeConfig.botId}
              baseUrl={vibeConfig.baseUrl}
              storageKey={vibeStorageKey}
              pendingPrompt={pendingPrompt}
              onPendingPromptConsumed={onPendingPromptConsumed}
            />
          </>
        ) : (
          <>
            <ChatHeader
              isLoading={isLoading}
              onClearChat={onClearChat}
              onOpenTopicsDrawer={() => setIsTopicsOpen(true)}
              hasMessages={messages.length > 0}
            />

            {/* Scrollable Message History */}
            <div className="flex-1 overflow-y-auto sits-scroll px-4 sm:px-6 lg:px-8 py-5">
              <div className="max-w-3xl mx-auto space-y-5">
                {!isBotpressConfigured && (
                  <div className="rounded-2xl border border-[#DCE8FB] bg-[#EAF3FF]/80 px-4 py-3 text-xs text-[#1749B5]">
                    <span className="font-semibold">Botpress setup needed:</span>{' '}
                    Add <code className="px-1.5 py-0.5 rounded bg-white font-mono">VITE_BOTPRESS_BOT_ID</code>{' '}
                    or <code className="px-1.5 py-0.5 rounded bg-white font-mono">VITE_BOTPRESS_CLIENT_ID</code>{' '}
                    to your <code className="px-1.5 py-0.5 rounded bg-white font-mono">.env</code> file to connect live Botpress responses. Using preview mode for now.
                  </div>
                )}
                {messages.length === 0 ? (
              <div className="bg-white rounded-3xl p-7 text-center shadow-[0_8px_26px_rgba(52,120,232,0.07)] my-6">
                <div className="w-24 h-24 rounded-3xl sits-spotlight-bg mx-auto flex items-center justify-center mb-4">
                  <AssistantAvatar size="lg" mood="happy" />
                </div>
                <h2 className="font-display font-bold text-lg text-[#17243A]">
                  What can I help you with today?
                </h2>
                <p className="text-sm text-[#5E6E85] mt-1.5 max-w-md mx-auto">
                  Ask Solair about membership, activities, clearance, or SITS organization info.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {DEFAULT_SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => onSendMessage(q)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#EAF3FF] hover:bg-[#DCEBFF] text-[#1749B5] text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  isLatestAssistant={msg.id === latestAssistantId}
                  onSelectFollowUp={onSendMessage}
                  onRetry={msg.isError ? onRetry : undefined}
                />
              ))
            )}

            {/* Animated Typing Indicator */}
            {isLoading && (
              <div
                aria-live="polite"
                aria-label="Solair is typing"
                className="flex items-start gap-2.5 sm:gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-[#EAF3FF] flex items-center justify-center shrink-0">
                  <AssistantAvatar size="xs" mood="thinking" />
                </div>
                <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3.5 shadow-[0_4px_16px_rgba(52,120,232,0.06)] inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#3478E8] animate-bounce [animation-delay:-0.25s]" />
                  <span className="w-2 h-2 rounded-full bg-[#3478E8] animate-bounce [animation-delay:-0.12s]" />
                  <span className="w-2 h-2 rounded-full bg-[#3478E8] animate-bounce" />
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>
        </div>

            {/* Bottom Composer + Suggested Chips */}
            <div className="bg-[#F4F8FF]/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8 pt-2 pb-3.5">
              <div className="max-w-3xl mx-auto space-y-2.5">
                <SuggestedQuestions
                  questions={DEFAULT_SUGGESTED_QUESTIONS}
                  onSelectQuestion={onSendMessage}
                  disabled={isLoading}
                  layout="horizontal"
                />
                <MessageInput onSend={onSendMessage} disabled={isLoading} />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Desktop Contextual Panel (Suggested Questions & Quick Actions) */}
      <aside
        aria-label="Contextual Topics and Quick Actions"
        className="hidden xl:flex flex-col w-80 shrink-0 bg-[#F4F8FF] border-l border-[#E6EFFC] h-full overflow-y-auto sits-scroll p-5 space-y-6"
      >
        <div>
          <h2 className="font-display font-bold text-[#17243A] text-sm">
            Try Asking
          </h2>
          <div className="mt-3">
            <SuggestedQuestions
              questions={DEFAULT_SUGGESTED_QUESTIONS}
              onSelectQuestion={onSendMessage}
              disabled={isLoading}
              layout="vertical"
            />
          </div>
        </div>

        <div>
          <h2 className="font-display font-bold text-[#17243A] text-sm">
            Quick Shortcuts
          </h2>
          <div className="mt-3 space-y-2.5">
            {QUICK_ACTIONS.map((action) => (
              <QuickActionCard
                key={action.id}
                title={action.title}
                description={action.shortDescription}
                icon={CATEGORY_ICON_MAP[action.category]}
                onClick={() => onSendMessage(action.promptQuestion)}
                compact
              />
            ))}
          </div>
        </div>
      </aside>

      {/* Mobile / Tablet Topics Bottom Sheet Drawer */}
      {isTopicsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="SITS Quick Topics"
          className="xl:hidden fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#17243A]/40 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl max-h-[82vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#EEF4FF] flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-[#17243A] text-base">
                  Quick Topics
                </h2>
                <p className="text-xs text-[#5E6E85]">
                  Tap a shortcut to ask right away
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsTopicsOpen(false)}
                aria-label="Close topics"
                className="w-10 h-10 rounded-xl bg-[#F4F8FF] hover:bg-[#EAF3FF] text-[#17243A] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 space-y-5 sits-scroll bg-[#F4F8FF]">
              <div className="space-y-2.5">
                {QUICK_ACTIONS.map((action) => (
                  <QuickActionCard
                    key={action.id}
                    title={action.title}
                    description={action.shortDescription}
                    icon={CATEGORY_ICON_MAP[action.category]}
                    onClick={() => handleQuickPrompt(action.promptQuestion)}
                    compact
                  />
                ))}
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-semibold text-xs text-[#5E6E85]">
                  Popular Questions
                </h3>
                <SuggestedQuestions
                  questions={DEFAULT_SUGGESTED_QUESTIONS}
                  onSelectQuestion={handleQuickPrompt}
                  layout="vertical"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
