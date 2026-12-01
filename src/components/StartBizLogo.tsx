import React from 'react';

interface StartBizLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
  theme?: 'light' | 'dark' | 'auto';
}

export const StartBizLogo: React.FC<StartBizLogoProps> = ({
  size = 'md',
  showTagline = true,
  className = '',
  theme = 'light',
}) => {
  const dimensions = {
    sm: { w: 28, h: 28, text: 'text-lg', sub: 'text-[10px]', gap: 'gap-2' },
    md: { w: 34, h: 34, text: 'text-xl', sub: 'text-[11px]', gap: 'gap-2.5' },
    lg: { w: 44, h: 44, text: 'text-3xl', sub: 'text-xs', gap: 'gap-3' },
    xl: { w: 54, h: 54, text: 'text-3xl sm:text-4xl', sub: 'text-sm', gap: 'gap-3.5' },
  }[size];

  const accentColor = theme === 'dark' ? '#10B981' : '#059669';
  const accentSecondary = theme === 'dark' ? '#34D399' : '#10B981';

  const titleClass =
    theme === 'dark'
      ? 'text-white'
      : theme === 'auto'
      ? 'text-zinc-950 dark:text-zinc-50'
      : 'text-zinc-950';

  const taglineClass =
    theme === 'dark'
      ? 'text-zinc-400'
      : theme === 'auto'
      ? 'text-zinc-500 dark:text-zinc-400'
      : 'text-zinc-500';

  return (
    <div className={`inline-flex items-center ${dimensions.gap} select-none ${className}`}>
      <div
        className="relative shrink-0 flex items-center justify-center"
        style={{ width: dimensions.w, height: dimensions.h }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 48 48"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Barras ascendentes de crescimento */}
          <rect x="6" y="30" width="7" height="12" rx="2" fill={accentSecondary} />
          <rect x="17" y="23" width="7" height="19" rx="2" fill={accentColor} />
          <rect x="28" y="16" width="7" height="26" rx="2" fill={accentColor} />

          {/* Seta curva ascendente */}
          <path
            d="M6 26C14.5 24 25.5 18 35.5 8.5"
            stroke={accentColor}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M27.5 7.5H37.5V17.5"
            stroke={accentColor}
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="leading-none">
        <div className="flex items-baseline leading-none tracking-tight">
          <span className={`font-extrabold ${dimensions.text} ${titleClass}`}>
            Start
          </span>
          <span
            className={`font-extrabold ${dimensions.text} ${
              theme === 'auto' ? 'text-[#047857] dark:text-[#10B981]' : ''
            }`}
            style={theme === 'auto' ? undefined : { color: accentColor }}
          >
            Biz
          </span>
        </div>

        {showTagline && (
          <span className={`font-medium tracking-wide ${dimensions.sub} block mt-1 ${taglineClass}`}>
            Da ideia ao negócio.
          </span>
        )}
      </div>
    </div>
  );
};
