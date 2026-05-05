const paths = {
  bank: <path d="M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M3 18h18M5 8l7-4 7 4" />,
  book: <path d="M6 4h11a3 3 0 0 1 3 3v13H9a3 3 0 0 1-3-3V4Zm0 0H5a2 2 0 0 0-2 2v11a3 3 0 0 0 3 3h3" />,
  calendar: <path d="M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z" />,
  card: <path d="M4 7h16v10H4V7Zm0 3h16M7 14h4" />,
  coin: <path d="M12 6c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3Zm-8 3v6c0 1.7 3.6 3 8 3s8-1.3 8-3V9" />,
  file: <path d="M7 3h7l4 4v14H7V3Zm7 0v5h5M9 13h6M9 17h5" />,
  flag: <path d="M6 21V4h10l-1.5 4L16 12H6" />,
  grid: <path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" />,
  image: <path d="M4 5h16v14H4V5Zm3 10 3-3 2 2 3-4 4 5M8 9h.01" />,
  key: <path d="M14 14a5 5 0 1 1 1.4-3.8L21 10v4h-3v3h-4v-3Z" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-7 9 7 4 7-4M5 16l7 4 7-4" />,
  link: <path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1M14 11a5 5 0 0 0-7.1 0l-2 2A5 5 0 0 0 12 20.1l1.1-1.1" />,
  phone: <path d="M8 2h8a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm3 17h2" />,
  play: <path d="M8 5v14l11-7L8 5Z" />,
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />,
  target: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />,
  tool: <path d="M14.7 6.3a4 4 0 0 0 5 5L11 20l-5-5 8.7-8.7ZM6 14l4 4" />,
  trend: <path d="m4 16 5-5 4 4 7-8M15 7h5v5" />,
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" />,
  users: <path d="M16 11a3 3 0 1 0 0-6M8 11a3 3 0 1 0 0-6m0 9a5 5 0 0 0-5 5h10a5 5 0 0 0-5-5Zm8 0a5 5 0 0 1 5 5h-5" />,
};

export default function Icon({ name, className = '' }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {paths[name] || paths.grid}
    </svg>
  );
}
