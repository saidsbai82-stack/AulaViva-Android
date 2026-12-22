import React from "react";

interface BrandCrestProps {
  className?: string;
}

export const BrandCrest: React.FC<BrandCrestProps> = ({ className = "w-10 h-10" }) => {
  return (
    <div
      className={`rounded-2xl bg-aulaviva-gradient flex items-center justify-center p-2 text-white shadow-[0_4px_0_#172554] shrink-0 animate-float ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path
          d="M12 3L2 9l10 6 10-6-10-6z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 12v5c3 3 9 3 12 0v-5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19.5" cy="15" r="2.3" fill="#F97316" stroke="none" />
      </svg>
    </div>
  );
};
