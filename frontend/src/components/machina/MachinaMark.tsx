import React from "react";

export function MachinaMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="10" fill="#0B0C0E" />
      <path
        d="M8.5 16C8.5 12.6863 11.1863 10 14.5 10C16.7 10 18.4 11.2 19.6 13.1L20.4 14.4C21.3 15.8 22.3 16.5 23.5 16.5"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M23.5 16C23.5 19.3137 20.8137 22 17.5 22C15.3 22 13.6 20.8 12.4 18.9L11.6 17.6C10.7 16.2 9.7 15.5 8.5 15.5"
        stroke="#FFFFFF"
        strokeOpacity="0.48"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="2.1" fill="#FFFFFF" />
    </svg>
  );
}
