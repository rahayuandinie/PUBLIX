import React from 'react';

interface PublixLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTag?: boolean;
  className?: string;
}

export const PublixLogo: React.FC<PublixLogoProps> = ({
  size = 'md',
  showTag = false,
  className = '',
}) => {
  const iconDim = size === 'sm' ? 30 : size === 'lg' ? 42 : 36;
  const textSize =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
        ? 'text-2xl'
        : 'text-lg';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Rounded playful squircle base */}
        <rect x="2" y="2" width="40" height="40" rx="13" fill="#18181B" />
        {/* Candy spotlight halo behind the P */}
        <circle cx="25" cy="17" r="10" fill="#F5D76E" />
        <circle cx="30" cy="27" r="6" fill="#F2B8C6" />
        <circle cx="15" cy="29" r="5" fill="#9BCBF0" />
        {/* Custom bold stylized 'P' monogram + spark */}
        <path
          d="M14.5 32.5V12.5H23.2C27.5 12.5 30.2 14.9 30.2 18.8C30.2 22.7 27.5 25.1 23.2 25.1H19.4V32.5H14.5ZM19.4 21H22.7C24.5 21 25.5 20.1 25.5 18.8C25.5 17.5 24.5 16.6 22.7 16.6H19.4V21Z"
          fill="#FFFFFF"
        />
        {/* Tiny spotlight dot */}
        <circle cx="33.5" cy="11.5" r="2.3" fill="#A7B77B" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight text-zinc-950 ${textSize}`}
        >
          PUBLIX
          <span className="ml-0.5 inline-block text-[#E11D48]">!</span>
        </span>
        {showTag && (
          <span className="mt-0.5 text-[10px] font-bold tracking-wide text-zinc-500">
            CREATIVE PLANNER
          </span>
        )}
      </span>
    </span>
  );
};
