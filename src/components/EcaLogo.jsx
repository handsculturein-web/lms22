export default function EcaLogo({ size = 120, className = '' }) {
  return (
    <svg
      width={size}
      height={size * 0.83}
      viewBox="0 0 120 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ECA Logo"
    >
      <defs>
        <linearGradient id="silver" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c8d4e8" />
          <stop offset="40%" stopColor="#e8eef8" />
          <stop offset="100%" stopColor="#7a8fb0" />
        </linearGradient>
        <linearGradient id="navy" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d1f45" />
          <stop offset="50%" stopColor="#1a3a7a" />
          <stop offset="100%" stopColor="#0a1530" />
        </linearGradient>
      </defs>
      <polygon points="60,4 10,38 110,38" fill="url(#silver)" opacity="0.9" />
      <polygon points="60,10 20,38 100,38" fill="url(#navy)" />
      <polygon points="60,96 10,62 110,62" fill="url(#silver)" opacity="0.9" />
      <polygon points="60,90 20,62 100,62" fill="url(#navy)" />
      <rect x="6" y="38" width="26" height="4" fill="url(#silver)" rx="1" />
      <rect x="6" y="38" width="4" height="24" fill="url(#silver)" rx="1" />
      <rect x="6" y="58" width="26" height="4" fill="url(#silver)" rx="1" />
      <rect x="6" y="47" width="20" height="4" fill="url(#silver)" rx="1" opacity="0.7" />
      <path d="M44 38 Q38 50 44 62" stroke="url(#silver)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M68 38 Q62 38 57 42" stroke="url(#silver)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M68 62 Q62 62 57 58" stroke="url(#silver)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <polygon points="90,38 78,62 102,62" fill="none" stroke="url(#silver)" strokeWidth="5" strokeLinejoin="round" />
      <line x1="82" y1="54" x2="98" y2="54" stroke="url(#silver)" strokeWidth="4" />
      <text x="15" y="57" fontFamily="Arial Black,sans-serif" fontSize="19" fontWeight="900" fill="url(#silver)" textAnchor="middle" opacity="0.95">E</text>
      <text x="55" y="57" fontFamily="Arial Black,sans-serif" fontSize="19" fontWeight="900" fill="url(#silver)" textAnchor="middle" opacity="0.95">C</text>
      <text x="90" y="57" fontFamily="Arial Black,sans-serif" fontSize="19" fontWeight="900" fill="url(#silver)" textAnchor="middle" opacity="0.95">A</text>
    </svg>
  );
}
