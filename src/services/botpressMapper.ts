import type { BlockMessage, MessageBlock } from '@botpress/webchat';
import type { ChatMessageItem } from '../types/chatbot';

function formatMessageTime(timestamp?: Date | string): string {
  const date = timestamp ? new Date(timestamp) : new Date();
  if (Number.isNaN(date.getTime())) {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function extractBlockContent(block: MessageBlock): {
  content: string;
  followUpQuestions?: string[];
} {
  switch (block.type) {
    case 'text':
      return { content: block.text };

    case 'choice':
      return {
        content: block.text,
        followUpQuestions: block.options.map((opt) => opt.label),
      };

    case 'dropdown':
      return {
        content: block.text ?? '',
        followUpQuestions: block.options.map((opt) => opt.label),
      };

    case 'card': {
      const lines = [block.title ? `**${block.title}**` : '', block.subtitle ?? ''].filter(
        Boolean
      );
      return {
        content: lines.join('\n\n'),
        followUpQuestions: block.actions
          ?.filter((action) => action.variant === 'action')
          .map((action) => action.label),
      };
    }

    case 'bloc': {
      const textParts: string[] = [];
      const followUps: string[] = [];

      for (const item of block.items) {
        const extracted = extractBlockContent(item);
        if (extracted.content) {
          textParts.push(extracted.content);
        }
        if (extracted.followUpQuestions?.length) {
          followUps.push(...extracted.followUpQuestions);
        }
      }

      return {
        content: textParts.join('\n\n'),
        followUpQuestions: followUps.length > 0 ? followUps : undefined,
      };
    }

    case 'image':
      return { content: `[Image](${block.url})` };

    case 'file':
      return { content: `[${block.title || 'Attachment'}](${block.url})` };

    case 'audio':
      return { content: `[Audio](${block.url})` };

    case 'video':
      return { content: `[Video](${block.url})` };

    case 'location':
      return {
        content: block.title || `${block.latitude}, ${block.longitude}`,
      };

    default:
      return { content: '' };
  }
}

/**
 * Converts a Botpress Webchat `BlockMessage` into the app's `ChatMessageItem` shape.
 */
export function mapBotpressMessage(
  message: BlockMessage,
  currentUserId?: string
): ChatMessageItem | null {
  const { content, followUpQuestions } = extractBlockContent(message.block);
  if (!content.trim() && !followUpQuestions?.length) {
    return null;
  }

  const isUser = Boolean(currentUserId && message.authorId === currentUserId);

  return {
    id: message.id,
    role: isUser ? 'user' : 'assistant',
    content,
    timestamp: formatMessageTime(message.timestamp),
    followUpQuestions: isUser ? undefined : followUpQuestions,
    isError: message.status === 'failed',
  };
}
