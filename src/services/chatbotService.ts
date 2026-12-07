import type {
  ChatbotEngine,
  ChatbotRequestPayload,
  ChatbotResponsePayload,
} from '../types/chatbot';

/**
 * UI-only placeholder chat service.
 * Simulates async response timing so typing indicators, loading states,
 * and message bubbles can be previewed cleanly.
 */
export class UiPreviewChatbotEngine implements ChatbotEngine {
  async sendMessage(payload: ChatbotRequestPayload): Promise<ChatbotResponsePayload> {
    const trimmed = payload.message.trim();
    if (!trimmed) {
      throw new Error('Please enter a message before sending.');
    }

    await new Promise((resolve) => setTimeout(resolve, 550));

    return {
      text: `Thanks for asking: "${trimmed}".\n\nThis is a UI preview response from **Solair**. Connect your conversation engine or backend here to return live answers for ${payload.studentProfile?.program ?? 'IT'} students.`,
      followUpQuestions: [
        'How do I become a SITS member?',
        'What activities are coming up?',
      ],
    };
  }

  async resetSession(_sessionId: string): Promise<void> {
    await Promise.resolve();
  }
}

export function createChatbotEngine(): ChatbotEngine {
  return new UiPreviewChatbotEngine();
}
