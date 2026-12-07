import React from 'react';
import { HelpCircle } from 'lucide-react';

interface SuggestedQuestionsProps {
  questions: string[];
  onSelectQuestion: (question: string) => void;
  disabled?: boolean;
  layout?: 'horizontal' | 'vertical';
}

export const SuggestedQuestions: React.FC<SuggestedQuestionsProps> = ({
  questions,
  onSelectQuestion,
  disabled = false,
  layout = 'horizontal',
}) => {
  if (layout === 'vertical') {
    return (
      <div className="space-y-2">
        {questions.map((question) => (
          <button
            key={question}
            type="button"
            disabled={disabled}
            onClick={() => onSelectQuestion(question)}
            className="w-full text-left min-h-[42px] px-3.5 py-2.5 rounded-xl bg-[#F4F8FF] hover:bg-[#EAF3FF] border border-[#DCE8FB] hover:border-[#3478E8]/40 text-[13px] font-medium text-[#17243A] hover:text-[#1749B5] flex items-start gap-2.5 transition-all duration-150 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8]"
          >
            <HelpCircle className="w-4 h-4 text-[#3478E8] shrink-0 mt-0.5" />
            <span className="leading-snug">{question}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-label="Suggested questions"
      className="flex items-center gap-2 overflow-x-auto sits-scroll pb-1"
    >
      {questions.map((question) => (
        <button
          key={question}
          type="button"
          disabled={disabled}
          onClick={() => onSelectQuestion(question)}
          className="shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#EAF3FF] border border-[#DCE8FB] hover:border-[#3478E8]/50 text-xs font-medium text-[#17243A] hover:text-[#1749B5] transition-colors whitespace-nowrap disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8]"
        >
          {question}
        </button>
      ))}
    </div>
  );
};
