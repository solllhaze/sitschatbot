import React, { useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface MessageInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export const MessageInput: React.FC<MessageInputProps> = ({
  onSend,
  disabled = false,
  placeholder = 'Ask Solair about SITS membership, fees, events, or clearance…',
}) => {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const adjustHeight = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#DCE8FB] focus-within:border-[#3478E8] rounded-2xl p-1.5 pl-4 flex items-end gap-2 shadow-[0_6px_22px_rgba(23,73,181,0.07)] transition-colors"
    >
      <label htmlFor="sits-chat-input" className="sr-only">
        Ask Solair a question
      </label>
      <textarea
        id="sits-chat-input"
        ref={textareaRef}
        rows={1}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => {
          setValue(e.target.value);
          adjustHeight();
        }}
        onKeyDown={handleKeyDown}
        className="flex-1 bg-transparent resize-none py-2.5 text-[14.5px] text-[#17243A] placeholder:text-[#8290A5] focus:outline-none max-h-32 leading-snug disabled:opacity-60"
      />

      <button
        type="submit"
        disabled={!canSend}
        aria-label="Send message"
        className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8] focus-visible:ring-offset-1 ${
          canSend
            ? 'bg-[#17243A] hover:bg-[#3478E8] text-white shadow-sm active:scale-95'
            : 'bg-[#EAF3FF] text-[#8290A5] cursor-not-allowed'
        }`}
      >
        <ArrowUp className="w-5 h-5" strokeWidth={2.3} />
      </button>
    </form>
  );
};
