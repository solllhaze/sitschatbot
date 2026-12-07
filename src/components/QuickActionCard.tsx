import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface QuickActionCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
  compact?: boolean;
}

export const QuickActionCard: React.FC<QuickActionCardProps> = ({
  title,
  description,
  icon: Icon,
  onClick,
  compact = false,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group w-full text-left bg-white rounded-2xl shadow-[0_4px_20px_rgba(52,120,232,0.06)] hover:shadow-[0_10px_28px_rgba(52,120,232,0.13)] hover:-translate-y-0.5 transition-all duration-200 ease-out active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8] focus-visible:ring-offset-2 ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <div
          className={`shrink-0 rounded-2xl bg-[#EAF3FF] text-[#3478E8] flex items-center justify-center transition-all duration-200 group-hover:bg-[#3478E8] group-hover:text-white group-hover:scale-105 ${
            compact ? 'w-10 h-10' : 'w-12 h-12'
          }`}
        >
          <Icon className={compact ? 'w-4.5 h-4.5' : 'w-5 h-5'} strokeWidth={2.1} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display font-bold text-[#17243A] text-[15px] leading-snug group-hover:text-[#1749B5] transition-colors">
            {title}
          </h3>
          <p className="mt-0.5 text-[13px] leading-snug text-[#5E6E85] line-clamp-2">
            {description}
          </p>
        </div>
      </div>
    </button>
  );
};
