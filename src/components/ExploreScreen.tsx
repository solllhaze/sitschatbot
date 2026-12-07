import React from 'react';
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ClipboardCheck,
  Users,
} from 'lucide-react';
import { DEFAULT_SUGGESTED_QUESTIONS, QUICK_ACTIONS } from '../data/uiPrompts';

interface ExploreScreenProps {
  onAskQuestion: (question: string) => void;
}

const CATEGORY_ICONS = {
  membership: Users,
  activities: CalendarDays,
  clearance: ClipboardCheck,
  organization: Building2,
} as const;

export const ExploreScreen: React.FC<ExploreScreenProps> = ({ onAskQuestion }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-24 lg:py-10 space-y-10">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="font-display font-extrabold text-[#17243A] text-2xl sm:text-3xl tracking-tight">
          Explore Topics
        </h1>
        <p className="text-sm sm:text-base text-[#5E6E85] max-w-2xl">
          Choose a category or topic below to open a conversation with Solair.
        </p>
      </div>

      {/* Quick Action Categories */}
      <section aria-label="Quick Action Categories" className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {QUICK_ACTIONS.map((action) => {
          const Icon = CATEGORY_ICONS[action.category];
          return (
            <div
              key={action.id}
              className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_6px_24px_rgba(52,120,232,0.06)] flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#EAF3FF] text-[#3478E8] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-[#17243A] text-base">
                    {action.title}
                  </h2>
                  <p className="text-[13px] text-[#5E6E85] mt-0.5 leading-relaxed">
                    {action.shortDescription}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                {action.subtopics.map((sub) => (
                  <button
                    key={sub.label}
                    type="button"
                    onClick={() => onAskQuestion(sub.question)}
                    className="w-full min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F4F8FF] hover:bg-[#EAF3FF] text-left text-[13px] font-medium text-[#17243A] hover:text-[#1749B5] flex items-center justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8]"
                  >
                    <span>{sub.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#3478E8] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Popular Starter Questions */}
      <section aria-label="Suggested Questions" className="space-y-3">
        <h2 className="font-display font-bold text-[#17243A] text-lg">
          Popular Questions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DEFAULT_SUGGESTED_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => onAskQuestion(question)}
              className="group bg-white rounded-2xl p-4 shadow-[0_4px_18px_rgba(52,120,232,0.05)] hover:shadow-[0_10px_24px_rgba(52,120,232,0.11)] hover:-translate-y-0.5 transition-all text-left flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8]"
            >
              <span className="text-sm font-semibold text-[#17243A] group-hover:text-[#1749B5] transition-colors">
                {question}
              </span>
              <ArrowRight className="w-4 h-4 text-[#3478E8] shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
