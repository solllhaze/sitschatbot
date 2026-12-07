import React from 'react';
import { BookOpen, CheckCircle2, RotateCcw } from 'lucide-react';
import { AssistantAvatar } from './AssistantAvatar';

interface ChatHeaderProps {
  isLoading: boolean;
  onClearChat: () => void;
  onOpenTopicsDrawer?: () => void;
  hasMessages: boolean;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  isLoading,
  onClearChat,
  onOpenTopicsDrawer,
  hasMessages,
}) => {
  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#DCE8FB] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-2xl bg-[#EAF3FF] flex items-center justify-center shrink-0">
          <AssistantAvatar
            size="sm"
            mood={isLoading ? 'thinking' : 'happy'}
          />
        </div>
        <div className="min-w-0">
          <h1 className="font-display font-bold text-[#17243A] text-base leading-tight truncate">
            Solair
          </h1>
          <div className="flex items-center gap-1.5 text-xs text-[#5E6E85] mt-0.5">
            <CheckCircle2
              className="w-3.5 h-3.5 text-[#15803D] shrink-0"
              aria-hidden="true"
            />
            <span className="truncate">
              {isLoading ? 'Solair is thinking…' : 'Online · SITS Assistant'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {onOpenTopicsDrawer && (
          <button
            type="button"
            onClick={onOpenTopicsDrawer}
            className="xl:hidden min-h-[40px] px-3 py-2 rounded-xl bg-[#EAF3FF] hover:bg-[#DCEBFF] text-[#1749B5] text-xs font-semibold flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8] whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Topics</span>
          </button>
        )}

        <button
          type="button"
          onClick={onClearChat}
          disabled={!hasMessages || isLoading}
          title="Clear conversation"
          className="min-h-[40px] px-3 py-2 rounded-xl border border-[#DCE8FB] bg-white hover:bg-[#F4F8FF] text-[#5E6E85] hover:text-[#17243A] disabled:opacity-45 disabled:pointer-events-none text-xs font-medium flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8] whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>
    </header>
  );
};
