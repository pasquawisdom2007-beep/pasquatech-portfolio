export default function DigitalSpider() {
  return (
    <div className="digital-spider" aria-hidden="true">
      <div className="digital-spider__scanline" />
      <svg className="digital-spider__svg" viewBox="0 0 220 150" role="presentation">
        <defs>
          <linearGradient id="spider-shell" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#a9d5ff" />
            <stop offset="0.35" stopColor="#4b8fea" />
            <stop offset="1" stopColor="#174a9b" />
          </linearGradient>
          <radialGradient id="spider-core">
            <stop offset="0" stopColor="#d9ecff" />
            <stop offset="0.35" stopColor="#4b8fea" />
            <stop offset="1" stopColor="#173b77" />
          </radialGradient>
          <filter id="spider-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="digital-spider__legs" fill="none" stroke="url(#spider-shell)" strokeLinecap="round" strokeLinejoin="round">
          <path className="digital-spider__leg digital-spider__leg--1" d="M83 67 48 47 20 50 7 39" />
          <path className="digital-spider__leg digital-spider__leg--2" d="M78 78 39 70 15 78 5 70" />
          <path className="digital-spider__leg digital-spider__leg--3" d="M84 89 49 98 26 116 9 116" />
          <path className="digital-spider__leg digital-spider__leg--4" d="M137 67 172 47 200 50 213 39" />
          <path className="digital-spider__leg digital-spider__leg--5" d="M142 78 181 70 205 78 215 70" />
          <path className="digital-spider__leg digital-spider__leg--6" d="M136 89 171 98 194 116 211 116" />
        </g>

        <g filter="url(#spider-glow)">
          <ellipse cx="110" cy="86" rx="36" ry="42" fill="url(#spider-core)" stroke="#73b3ff" strokeWidth="2" />
          <path d="M89 55c9-18 43-18 52 0" fill="url(#spider-shell)" stroke="#9bceff" strokeWidth="2" />
          <path d="M91 103c11 12 27 14 38 0" fill="none" stroke="#8cc5ff" strokeOpacity="0.65" strokeWidth="2" />
          <path d="M110 57v58M83 84h54" stroke="#b9ddff" strokeOpacity="0.35" />
          <circle cx="101" cy="64" r="5" fill="#e6f4ff" />
          <circle cx="119" cy="64" r="5" fill="#e6f4ff" />
          <circle className="digital-spider__pupil digital-spider__pupil--left" cx="102" cy="64" r="2.2" fill="#07152b" />
          <circle className="digital-spider__pupil digital-spider__pupil--right" cx="118" cy="64" r="2.2" fill="#07152b" />
          <circle cx="110" cy="84" r="5" fill="#9ed0ff" />
          <path d="M106 84h8M110 80v8" stroke="#173b77" strokeWidth="1.5" />
          <path d="M101 117h18" stroke="#86c0ff" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
