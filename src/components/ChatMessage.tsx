import React from 'react';
import { RefreshCw } from 'lucide-react';
import type { ChatMessageItem } from '../types/chatbot';
import { AssistantAvatar } from './AssistantAvatar';

interface ChatMessageProps {
  message: ChatMessageItem;
  isLatestAssistant?: boolean;
  onSelectFollowUp?: (question: string) => void;
  onRetry?: () => void;
}

/**
 * Safely formats inline bold (**text**), italic (*text*), and markdown/plain links.
 */
function renderInlineText(text: string): React.ReactNode[] {
  const tokenRegex =
    /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\/[^\s)]+|facebook\.com\/SITS\.DSSC)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={match.index} className="font-semibold">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={match.index} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('[') && token.includes('](')) {
      const splitIdx = token.indexOf('](');
      const label = token.slice(1, splitIdx);
      const href = token.slice(splitIdx + 2, -1);
      parts.push(
        <a
          key={match.index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-[#3478E8]/45 underline-offset-2 text-[#1749B5] hover:text-[#3478E8] font-medium break-all"
        >
          {label}
        </a>
      );
    } else {
      const href = token.startsWith('http') ? token : `https://${token}`;
      parts.push(
        <a
          key={match.index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-[#3478E8]/45 underline-offset-2 text-[#1749B5] hover:text-[#3478E8] font-medium break-all"
        >
          {token}
        </a>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function FormattedContent({ content }: { content: string }) {
  const blocks = content.split('\n\n');

  return (
    <div className="space-y-2.5 text-[14.5px] leading-relaxed">
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n');
        const listLines = lines.filter((line) => line.trim().startsWith('- '));

        if (listLines.length === lines.length) {
          return (
            <ul key={bIdx} className="space-y-1.5 pl-4 list-disc marker:text-[#3478E8]">
              {lines.map((line, lIdx) => (
                <li key={lIdx} className="pl-0.5">
                  {renderInlineText(line.trim().slice(2))}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <div key={bIdx} className="space-y-1.5">
            {lines.map((line, lIdx) => {
              const trimmed = line.trim();
              if (trimmed.startsWith('- ')) {
                return (
                  <div key={lIdx} className="flex items-start gap-2 pl-1">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#3478E8] shrink-0"
                    />
                    <span>{renderInlineText(trimmed.slice(2))}</span>
                  </div>
                );
              }
              return <p key={lIdx}>{renderInlineText(line)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  isLatestAssistant = false,
  onSelectFollowUp,
  onRetry,
}) => {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex flex-col items-end">
        <div className="max-w-[84%] sm:max-w-[70%] bg-[#3478E8] text-white px-4 py-3 rounded-2xl rounded-br-sm shadow-[0_6px_18px_rgba(52,120,232,0.22)]">
          <p className="text-[14.5px] leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>
        <span className="mt-1.5 text-[11px] tabular-nums text-[#8290A5] px-1">
          {message.timestamp}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2.5 sm:gap-3">
      <div className="w-8 h-8 rounded-full bg-[#EAF3FF] flex items-center justify-center shrink-0 mt-0.5">
        <AssistantAvatar size="xs" mood={message.isError ? 'thinking' : 'happy'} />
      </div>

      <div className="flex-1 min-w-0 max-w-[90%] sm:max-w-[78%]">
        <div
          className={`px-4 py-3.5 rounded-2xl rounded-tl-sm ${
            message.isError
              ? 'bg-[#FEF2F2] text-[#7F1D1D]'
              : 'bg-white text-[#17243A] shadow-[0_4px_18px_rgba(52,120,232,0.06)]'
          }`}
        >
          <FormattedContent content={message.content} />

          {message.isError && onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 min-h-[36px] px-3 py-1.5 rounded-xl bg-[#991B1B] text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#7F1D1D] transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Try Again</span>
            </button>
          )}
        </div>

        <div className="mt-1.5 px-1 flex items-center gap-2 text-[11px] text-[#8290A5]">
          <span className="tabular-nums">Solair · {message.timestamp}</span>
        </div>

        {isLatestAssistant &&
          message.followUpQuestions &&
          message.followUpQuestions.length > 0 &&
          onSelectFollowUp && (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {message.followUpQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => onSelectFollowUp(q)}
                  className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#EAF3FF] hover:bg-[#DCEBFF] text-[#1749B5] text-xs font-medium text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8]"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
      </div>
    </div>
  );
};
