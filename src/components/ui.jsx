export function Logo({ light = false, title = "AI DOCTOR" }) {
  return (
    <div className="brand-row">
      <div className={`logo-mark ${light ? "light" : ""}`} aria-hidden>
        <svg width="26" height="26" viewBox="0 0 64 64" fill="none">
          <rect x="27" y="14" width="10" height="36" rx="3" fill={light ? "#2F6BFF" : "#fff"} />
          <rect x="14" y="27" width="36" height="10" rx="3" fill={light ? "#2F6BFF" : "#fff"} />
          <path d="M18 32h6l3-6 5 12 3-6h11" stroke={light ? "#fff" : "#9dc0ff"} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
      <div>
        <div>{title}</div>
        {light ? null : <div style={{ fontSize: 12, opacity: 0.75, fontWeight: 600 }}>Smarter Care. Healthier You.</div>}
      </div>
    </div>
  );
}

export function Robot() {
  return (
    <div className="bot" aria-hidden>
      <div className="bot-head">
        <span className="bot-eye l" />
        <span className="bot-eye r" />
      </div>
      <div className="bot-coat">
        <div className="bot-cross">+</div>
      </div>
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
    </div>
  );
}
