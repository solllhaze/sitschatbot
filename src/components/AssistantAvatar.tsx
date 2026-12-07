import React, { useState } from 'react';

export type MascotMood = 'happy' | 'thinking' | 'helpful' | 'excited';

interface AssistantAvatarProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  mood?: MascotMood;
  interactive?: boolean;
  onClick?: () => void;
  className?: string;
}

const SIZE_MAP: Record<NonNullable<AssistantAvatarProps['size']>, number> = {
  xs: 28,
  sm: 36,
  md: 46,
  lg: 92,
  xl: 138,
};

/**
 * Cute, chubby rounded blue SITS mascot with expressive eyes and subtle interactive bounce.
 */
export const AssistantAvatar: React.FC<AssistantAvatarProps> = ({
  size = 'md',
  mood = 'happy',
  interactive = false,
  onClick,
  className = '',
}) => {
  const px = SIZE_MAP[size];
  const uid = React.useId().replace(/:/g, '');
  const [booped, setBooped] = useState(false);

  const handleClick = () => {
    if (interactive) {
      setBooped(true);
      setTimeout(() => setBooped(false), 450);
    }
    onClick?.();
  };

  const activeMood = booped ? 'excited' : mood;

  const svg = (
    <svg
      width={px}
      height={px}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Solair — SITS Assistant Mascot"
      className={`transition-transform duration-300 ease-out ${
        booped ? 'scale-110 -rotate-3' : interactive ? 'hover:scale-105 cursor-pointer' : ''
      } ${className}`}
    >
      <defs>
        <radialGradient id={`body-${uid}`} cx="36%" cy="26%" r="74%">
          <stop offset="0%" stopColor="#7BB8FF" />
          <stop offset="50%" stopColor="#3478E8" />
          <stop offset="100%" stopColor="#1749B5" />
        </radialGradient>
        <linearGradient id={`ear-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#66A6FF" />
          <stop offset="100%" stopColor="#2159C6" />
        </linearGradient>
        <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1749B5" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#1749B5" stopOpacity="0" />
        </radialGradient>
      </defs>

      {(size === 'lg' || size === 'xl') && (
        <ellipse cx="60" cy="111" rx="35" ry="6.5" fill={`url(#shadow-${uid})`} />
      )}

      {/* Chubby little ears */}
      <ellipse cx="33" cy="25" rx="10" ry="11" transform="rotate(-14 33 25)" fill={`url(#ear-${uid})`} />
      <ellipse cx="33" cy="25" rx="4.5" ry="5" transform="rotate(-14 33 25)" fill="#9ACAFF" opacity="0.55" />

      <ellipse cx="87" cy="25" rx="10" ry="11" transform="rotate(14 87 25)" fill={`url(#ear-${uid})`} />
      <ellipse cx="87" cy="25" rx="4.5" ry="5" transform="rotate(14 87 25)" fill="#9ACAFF" opacity="0.55" />

      {/* Stubby arms */}
      <ellipse
        cx="20"
        cy={activeMood === 'excited' ? '63' : '71'}
        rx="8.5"
        ry="12"
        transform={activeMood === 'excited' ? 'rotate(48 20 63)' : 'rotate(24 20 71)'}
        fill="#2460CE"
      />
      <ellipse
        cx="100"
        cy={activeMood === 'excited' ? '63' : '71'}
        rx="8.5"
        ry="12"
        transform={activeMood === 'excited' ? 'rotate(-48 100 63)' : 'rotate(-24 100 71)'}
        fill="#2460CE"
      />

      {/* Little feet */}
      <ellipse cx="44" cy="102" rx="10.5" ry="7" fill="#1749B5" />
      <ellipse cx="76" cy="102" rx="10.5" ry="7" fill="#1749B5" />

      {/* Plump friendly body */}
      <path
        d="M22 63C22 33 37 19 60 19C83 19 98 33 98 63C98 88 85 103 60 103C35 103 22 88 22 63Z"
        fill={`url(#body-${uid})`}
      />

      {/* Soft glossy shine */}
      <ellipse
        cx="45"
        cy="33"
        rx="16"
        ry="7.5"
        transform="rotate(-18 45 33)"
        fill="#FFFFFF"
        opacity="0.24"
      />

      {/* Cute cheeks */}
      <ellipse cx="34" cy="67" rx="6.5" ry="3.8" fill="#A3D0FF" opacity="0.55" />
      <ellipse cx="86" cy="67" rx="6.5" ry="3.8" fill="#A3D0FF" opacity="0.55" />

      {/* Expressive eyes */}
      {activeMood === 'excited' ? (
        <>
          <path
            d="M38 56C41 49 52 49 54 56"
            stroke="#17243A"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M66 56C68 49 79 49 82 56"
            stroke="#17243A"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <ellipse cx="47" cy="54" rx="11.5" ry="13.5" fill="#FFFFFF" />
          <ellipse cx="73" cy="54" rx="11.5" ry="13.5" fill="#FFFFFF" />

          {activeMood === 'thinking' ? (
            <>
              <circle cx="50" cy="50.5" r="6.8" fill="#17243A" />
              <circle cx="76" cy="50.5" r="6.8" fill="#17243A" />
              <circle cx="52.5" cy="48" r="2.3" fill="#FFFFFF" />
              <circle cx="78.5" cy="48" r="2.3" fill="#FFFFFF" />
            </>
          ) : (
            <>
              <circle cx="48.5" cy="55" r="7.4" fill="#17243A" />
              <circle cx="71.5" cy="55" r="7.4" fill="#17243A" />
              <circle cx="51" cy="51.5" r="2.6" fill="#FFFFFF" />
              <circle cx="74" cy="51.5" r="2.6" fill="#FFFFFF" />
              <circle cx="46" cy="58.5" r="1.2" fill="#FFFFFF" opacity="0.75" />
              <circle cx="69" cy="58.5" r="1.2" fill="#FFFFFF" opacity="0.75" />
            </>
          )}
        </>
      )}

      {/* Mouth */}
      {activeMood === 'thinking' ? (
        <ellipse cx="60" cy="70.5" rx="3.4" ry="2.6" fill="#17243A" />
      ) : activeMood === 'excited' ? (
        <path
          d="M52 67C55 75 65 75 68 67Z"
          fill="#17243A"
        />
      ) : (
        <path
          d="M53.5 68.5C56.2 72.5 63.8 72.5 66.5 68.5"
          stroke="#17243A"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );

  if (!interactive) {
    return svg;
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Tap Solair for a friendly SITS tip"
      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8] rounded-full p-1 select-none"
    >
      {svg}
    </button>
  );
};
