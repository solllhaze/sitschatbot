import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ClipboardCheck,
  Users,
} from 'lucide-react';
import type { NavTab, StudentProfile } from '../types/chatbot';
import { QUICK_ACTIONS } from '../data/uiPrompts';
import { AssistantAvatar } from './AssistantAvatar';
import { QuickActionCard } from './QuickActionCard';
import { SITSLogo } from './SITSLogo';

interface HomeScreenProps {
  studentProfile: StudentProfile;
  onStartConversation: () => void;
  onQuickAction: (question: string) => void;
  onNavigate: (tab: NavTab) => void;
}

const HOME_CARD_META: Record<
  'membership' | 'activities' | 'clearance' | 'organization',
  { title: string; icon: typeof Users }
> = {
  membership: { title: 'Membership Information', icon: Users },
  activities: { title: 'SITS Activities', icon: CalendarDays },
  clearance: { title: 'Clearance Assistance', icon: ClipboardCheck },
  organization: { title: 'Organization Information', icon: Building2 },
};

const MASCOT_GREETINGS = [
  "Hi! I'm Solair, your SITS assistant. Ready to help you today!",
  'Need info on membership, events, or clearance? Just ask!',
  'Tap any quick topic or start a conversation anytime!',
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  studentProfile,
  onStartConversation,
  onQuickAction,
  onNavigate,
}) => {
  const [greetingIndex, setGreetingIndex] = useState(0);

  const handleMascotTap = () => {
    setGreetingIndex((prev) => (prev + 1) % MASCOT_GREETINGS.length);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-24 lg:py-10 space-y-8">
      {/* Top Greeting Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <SITSLogo size={46} className="shrink-0 rounded-2xl lg:hidden" />
          <div className="min-w-0">
            <h1 className="font-display font-extrabold text-[#17243A] text-2xl sm:text-3xl tracking-tight leading-tight">
              Hello, IT Student!
            </h1>
            <p className="text-sm sm:text-base text-[#5E6E85] mt-0.5">
              Solair, your SITS assistant, is here to help.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="shrink-0 min-h-[40px] px-3.5 py-2 rounded-2xl bg-white shadow-[0_4px_16px_rgba(52,120,232,0.08)] hover:bg-[#EAF3FF] text-xs font-semibold text-[#1749B5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8] whitespace-nowrap"
        >
          {studentProfile.program} · {studentProfile.campus.replace(' Campus', '')}
        </button>
      </div>

      {/* Main Companion Stage + Quick Access */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="sits-spotlight-bg rounded-[32px] p-6 sm:p-7 flex flex-col items-center justify-between relative overflow-hidden shadow-[0_14px_38px_rgba(52,120,232,0.12)]">
            <svg
              aria-hidden="true"
              className="w-7 h-7 text-white/85 absolute top-8 left-7 pointer-events-none"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>
            <svg
              aria-hidden="true"
              className="w-5 h-5 text-white/80 absolute top-16 right-8 pointer-events-none"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>
            <svg
              aria-hidden="true"
              className="w-4 h-4 text-white/75 bottom-28 right-12 absolute pointer-events-none"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>

            <div className="w-full flex items-center justify-between mb-3 z-10">
              <span className="font-display font-bold text-[#17243A] text-base">
                Solair
              </span>
              <span className="text-xs font-medium text-[#1749B5]/80">
                SITS Companion
              </span>
            </div>

            <div className="relative bg-white rounded-2xl px-4 py-3 shadow-[0_6px_20px_rgba(23,73,181,0.08)] max-w-xs text-center z-10">
              <p className="text-[13.5px] font-medium text-[#17243A] leading-snug">
                {MASCOT_GREETINGS[greetingIndex]}
              </p>
              <div
                aria-hidden="true"
                className="w-3 h-3 bg-white rotate-45 mx-auto -mb-4 mt-1.5"
              />
            </div>

            <div className="my-5 animate-sits-float z-10 flex flex-col items-center">
              <AssistantAvatar
                size="xl"
                mood="happy"
                interactive
                onClick={handleMascotTap}
              />
              <span className="text-[11px] font-medium text-[#1749B5]/70 mt-1 select-none">
                Tap Solair to say hi
              </span>
            </div>

            <div className="w-full grid grid-cols-2 gap-3 z-10">
              <button
                type="button"
                onClick={() => onQuickAction('How do I become a SITS member?')}
                className="bg-white/95 hover:bg-white rounded-2xl p-3.5 text-left shadow-[0_4px_14px_rgba(23,73,181,0.06)] transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8]"
              >
                <p className="text-xs font-medium text-[#5E6E85]">Membership</p>
                <p className="font-display font-bold text-base sm:text-lg text-[#17243A] mt-0.5">
                  Join SITS
                </p>
              </button>

              <button
                type="button"
                onClick={() => onQuickAction('What activities are coming up?')}
                className="bg-white/95 hover:bg-white rounded-2xl p-3.5 text-left shadow-[0_4px_14px_rgba(23,73,181,0.06)] transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8]"
              >
                <p className="text-xs font-medium text-[#5E6E85]">Events</p>
                <p className="font-display font-bold text-base sm:text-lg text-[#17243A] mt-0.5">
                  Activities
                </p>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onStartConversation}
            className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#17243A] hover:bg-[#1749B5] text-white font-display font-bold text-[15.5px] flex items-center justify-center gap-2.5 shadow-[0_10px_26px_rgba(23,36,58,0.2)] transition-all duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8] focus-visible:ring-offset-2"
          >
            <span>Start Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right Column: Welcome Card & Quick Access */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-[0_6px_24px_rgba(52,120,232,0.06)] space-y-3">
            <div className="flex items-center gap-3">
              <SITSLogo size={40} className="rounded-xl shrink-0 hidden lg:block" />
              <div>
                <h2 className="font-display font-bold text-[#17243A] text-lg leading-snug">
                  DSSC Society of Information Technology Students
                </h2>
                <p className="text-xs text-[#5E6E85]">
                  Student Organization Companion
                </p>
              </div>
            </div>
            <p className="text-[14.5px] leading-relaxed text-[#5E6E85]">
              Have a question about membership, upcoming activities, clearance,
              or organization info? Pick a shortcut below or start chatting with Solair!
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-display font-bold text-[#17243A] text-lg">
                Quick Access
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="text-sm font-semibold text-[#3478E8] hover:text-[#1749B5] transition-colors"
              >
                Explore all
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {QUICK_ACTIONS.map((action) => {
                const meta = HOME_CARD_META[action.category];
                return (
                  <QuickActionCard
                    key={action.id}
                    title={meta.title}
                    description={action.shortDescription}
                    icon={meta.icon}
                    onClick={() => onQuickAction(action.promptQuestion)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
