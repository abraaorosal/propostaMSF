const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  strokeWidth: 1.8,
};

export default function Icon({ name, size = 22, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      {...baseProps}
    >
      {renderIcon(name)}
    </svg>
  );
}

function renderIcon(name) {
  switch (name) {
    case 'download':
      return (
        <>
          <path d="M12 3v11" />
          <path d="m7.5 10.5 4.5 4.5 4.5-4.5" />
          <path d="M4 20h16" />
        </>
      );
    case 'arrow':
      return (
        <>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </>
      );
    case 'dashboard':
      return (
        <>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7 8h5" />
          <path d="M7 12h10" />
          <path d="M7 16h6" />
          <path d="M16.5 7.5v3" />
        </>
      );
    case 'sales':
      return (
        <>
          <path d="M4 18h16" />
          <path d="M6 15.5 10.3 11l3.2 3.2L19 8.5" />
          <path d="M15 8.5H19v4" />
        </>
      );
    case 'engineering':
      return (
        <>
          <path d="m14.5 4.5 5 5" />
          <path d="m12 7 5 5" />
          <path d="m4 20 6.2-1.5 8.3-8.3a1.8 1.8 0 0 0 0-2.6l-2.1-2.1a1.8 1.8 0 0 0-2.6 0l-8.3 8.3Z" />
        </>
      );
    case 'production':
      return (
        <>
          <path d="M4 8h16" />
          <path d="M6 8V5h12v3" />
          <rect x="5" y="8" width="14" height="11" rx="2" />
          <path d="M9 12h6" />
          <path d="M9 15h3" />
        </>
      );
    case 'inventory':
      return (
        <>
          <path d="M4 7.5 12 3l8 4.5-8 4.5Z" />
          <path d="M4 7.5V16l8 5 8-5V7.5" />
          <path d="M12 12v9" />
        </>
      );
    case 'finance':
      return (
        <>
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M3 10h18" />
          <path d="M7 15h4" />
          <path d="M15.5 15h1" />
        </>
      );
    case 'users':
      return (
        <>
          <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
          <path d="M16.5 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
          <path d="M4.5 19a4.5 4.5 0 0 1 9 0" />
          <path d="M14 19a3.5 3.5 0 0 1 6 0" />
        </>
      );
    case 'system':
      return (
        <>
          <rect x="3" y="4" width="7" height="6" rx="1.5" />
          <rect x="14" y="4" width="7" height="6" rx="1.5" />
          <rect x="8.5" y="14" width="7" height="6" rx="1.5" />
          <path d="M10 7h4" />
          <path d="M12 10v4" />
        </>
      );
    case 'integration':
      return (
        <>
          <path d="M7 7h10" />
          <path d="m14.5 4.5 2.5 2.5-2.5 2.5" />
          <path d="M17 17H7" />
          <path d="m9.5 14.5-2.5 2.5 2.5 2.5" />
        </>
      );
    case 'automation':
      return (
        <>
          <path d="m12 3 1.9 4.6L18.5 9l-4.6 1.4L12 15l-1.9-4.6L5.5 9l4.6-1.4Z" />
          <path d="m18 15 .9 2.1 2.1.9-2.1.9L18 21l-.9-2.1-2.1-.9 2.1-.9Z" />
          <path d="m5 14 .7 1.6 1.6.7-1.6.7L5 18.6 4.3 17l-1.6-.7 1.6-.7Z" />
        </>
      );
    case 'target':
      return (
        <>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2.5" />
          <path d="M12 19.5V22" />
          <path d="M2 12h2.5" />
          <path d="M19.5 12H22" />
        </>
      );
    case 'shield':
      return (
        <>
          <path d="M12 3 5 6v5.5c0 4.3 2.9 7.6 7 9.5 4.1-1.9 7-5.2 7-9.5V6Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      );
    case 'qr':
      return (
        <>
          <rect x="3" y="3" width="7" height="7" rx="1.2" />
          <rect x="14" y="3" width="7" height="7" rx="1.2" />
          <rect x="3" y="14" width="7" height="7" rx="1.2" />
          <path d="M15 14h2" />
          <path d="M19 14h2v2" />
          <path d="M15 18h3" />
          <path d="M20 17v4" />
          <path d="M17 20h1" />
        </>
      );
    case 'mail':
      return (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m5 7 7 5 7-5" />
        </>
      );
    case 'phone':
      return (
        <>
          <path d="M6.8 4h3l1.2 4-1.7 1.7a15 15 0 0 0 5 5L16 13l4 1.2v3a2 2 0 0 1-2.2 2A15.8 15.8 0 0 1 4.8 6.2 2 2 0 0 1 6.8 4Z" />
        </>
      );
    case 'globe':
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a14 14 0 0 1 0 18" />
          <path d="M12 3a14 14 0 0 0 0 18" />
        </>
      );
    case 'clock':
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      );
    case 'check':
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m8.5 12.5 2.4 2.4 4.6-5.1" />
        </>
      );
    default:
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5" />
          <path d="M12 16h.01" />
        </>
      );
  }
}
