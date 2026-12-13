export function TechFloatingIcons() {
  return (
    <div className="hero-tech-arc" aria-label="Core frontend technologies">
      {/* Subtle curved connecting arc */}
      <svg
        className="hero-tech-arc__line"
        viewBox="0 0 150 400"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M116 28C48 92 26 200 44 274C56 322 82 356 112 374"
          stroke="var(--color-hero-arc)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>

      {/* React */}
      <div
        className="hero-tech-node hero-tech-node--react"
        title="React.js"
        aria-label="React.js"
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#00D8FF" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.8" stroke="#00D8FF" strokeWidth="1.7" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            transform="rotate(60 16 16)"
            stroke="#00D8FF"
            strokeWidth="1.7"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            transform="rotate(120 16 16)"
            stroke="#00D8FF"
            strokeWidth="1.7"
          />
        </svg>
      </div>

      {/* Next.js */}
      <div
        className="hero-tech-node hero-tech-node--nextjs"
        title="Next.js"
        aria-label="Next.js"
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#111827" />
          <path
            d="M11.5 21.5V10.8L22.2 24.4"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 10.8V17.6"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* JavaScript */}
      <div
        className="hero-tech-node hero-tech-node--js"
        title="JavaScript"
        aria-label="JavaScript"
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#F7DF1E" />
          <path
            d="M15.4 17.5V22.5C15.4 24.1 14.4 25 12.8 25C11.6 25 10.8 24.4 10.3 23.6L11.8 22.6C12.1 23.1 12.4 23.4 12.9 23.4C13.4 23.4 13.7 23.1 13.7 22.3V17.5H15.4ZM21.9 22.7C21.9 24.2 20.6 25.1 18.8 25.1C17.3 25.1 16.3 24.4 15.8 23.5L17.4 22.5C17.8 23.1 18.2 23.5 18.9 23.5C19.6 23.5 20 23.2 20 22.7C20 22.2 19.6 21.9 18.6 21.5L18.1 21.3C16.7 20.7 16 19.9 16 18.6C16 17.2 17.1 16.2 18.8 16.2C20 16.2 20.9 16.7 21.4 17.6L19.9 18.5C19.6 18 19.2 17.7 18.7 17.7C18.1 17.7 17.8 18 17.8 18.4C17.8 18.9 18.1 19.2 19 19.5L19.5 19.7C21.1 20.4 21.9 21.2 21.9 22.7Z"
            fill="#17233F"
          />
        </svg>
      </div>

      {/* WordPress */}
      <div
        className="hero-tech-node hero-tech-node--wp"
        title="WordPress"
        aria-label="WordPress"
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" stroke="#21759B" strokeWidth="1.9" />
          <path
            d="M5.4 12.2H9.2L12.7 22.5L15.7 13.5L14.2 9.8H17.8L21.1 22.5L24.5 12.2H26.4"
            stroke="#21759B"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Tailwind CSS */}
      <div
        className="hero-tech-node hero-tech-node--tailwind"
        title="Tailwind CSS"
        aria-label="Tailwind CSS"
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 9.5C12.2 9.5 9.8 11.4 8.9 15.2C10.2 13.3 11.8 12.6 13.7 13.1C14.8 13.4 15.5 14.2 16.4 15C17.7 16.4 19.3 18 22.6 18C26.4 18 28.8 16.1 29.7 12.3C28.4 14.2 26.8 14.9 24.9 14.4C23.8 14.1 23.1 13.3 22.2 12.5C20.9 11.1 19.3 9.5 16 9.5ZM8.9 18C5.1 18 2.7 19.9 1.8 23.7C3.1 21.8 4.7 21.1 6.6 21.6C7.7 21.9 8.4 22.7 9.3 23.5C10.6 24.9 12.2 26.5 15.5 26.5C19.3 26.5 21.7 24.6 22.6 20.8C21.3 22.7 19.7 23.4 17.8 22.9C16.7 22.6 16 21.8 15.1 21C13.8 19.6 12.2 18 8.9 18Z"
            fill="#38BDF8"
          />
        </svg>
      </div>
    </div>
  );
}
