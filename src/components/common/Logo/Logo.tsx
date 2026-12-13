export function Logo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 29V7H18.5C23.2 7 26.5 9.9 26.5 14.2C26.5 18.4 23.2 21.2 18.5 21.2H12.2"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.2 21.2L26.8 29"
        stroke="var(--color-accent)"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <circle cx="8" cy="29" r="1.6" fill="var(--color-accent)" />
    </svg>
  );
}
