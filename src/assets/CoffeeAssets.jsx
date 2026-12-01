export function BeanMark({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <ellipse
        cx="12"
        cy="12"
        rx="6.2"
        ry="9.2"
        transform="rotate(28 12 12)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M15.6 4.2C13.6 7.5 13.8 10.6 12 12C10.2 13.4 10.4 16.5 8.4 19.8"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HairlineArrow({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.5 10H16.5M16.5 10L11.5 5M16.5 10L11.5 15"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function DiagonalArrow({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5.5 14.5L14.5 5.5M14.5 5.5H7M14.5 5.5V13"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}
