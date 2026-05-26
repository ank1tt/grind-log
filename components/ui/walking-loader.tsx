export function WalkingLoader({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-16">
      <div className="loader">
        {/* Head */}
        <svg className="head" width="70" height="70" viewBox="0 0 70 70">
          <circle cx="35" cy="35" r="32" fill="#6366f1" />
          <circle cx="23" cy="30" r="6" fill="white" />
          <circle cx="47" cy="30" r="6" fill="white" />
          <circle cx="25" cy="31" r="3" fill="#1e1b4b" />
          <circle cx="49" cy="31" r="3" fill="#1e1b4b" />
          <path d="M 24 48 Q 35 57 46 48" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>

        {/* Body */}
        <svg className="bod" width="95" height="85" viewBox="0 0 95 85">
          <ellipse cx="47" cy="42" rx="40" ry="38" fill="#818cf8" />
          <ellipse cx="47" cy="28" rx="18" ry="10" fill="#6366f1" opacity="0.5" />
        </svg>

        {/* Right leg */}
        <svg className="legr" width="45" height="65" viewBox="0 0 45 65">
          <path d="M 18 0 C 12 22 28 38 22 65" stroke="#6366f1" strokeWidth="13" fill="none" strokeLinecap="round" />
          <path d="M 18 0 C 12 22 28 38 22 65" stroke="#a5b4fc" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.4" />
        </svg>

        {/* Left leg */}
        <svg className="legl" width="45" height="65" viewBox="0 0 45 65">
          <path d="M 18 0 C 12 22 28 38 22 65" stroke="#818cf8" strokeWidth="13" fill="none" strokeLinecap="round" />
          <path d="M 18 0 C 12 22 28 38 22 65" stroke="#c7d2fe" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.4" />
        </svg>

        {/* Ground */}
        <svg id="gnd" width="600" height="24" viewBox="0 0 600 24">
          <path
            d="M0 12 Q30 4 60 12 Q90 20 120 12 Q150 4 180 12 Q210 20 240 12 Q270 4 300 12 Q330 20 360 12 Q390 4 420 12 Q450 20 480 12 Q510 4 540 12 Q570 20 600 12"
            stroke="#6366f1"
            strokeWidth="3"
            fill="none"
          />
        </svg>
      </div>

      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
}
