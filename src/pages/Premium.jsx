const features = [
  "Unlimited AI chats",
  "Unlimited report analysis",
  "AI image analysis (skin, food, X-ray)",
  "Voice AI assistant",
  "Priority responses",
  "Ad-free experience",
  "Advanced health insights",
  "Family profiles",
];

export default function Premium() {
  return (
    <div className="main">
      <div className="premium-card">
        <div style={{ fontSize: 36 }}>👑</div>
        <h2 style={{ color: "#fff" }}>AI Doctor Premium</h2>
        <p>Unlock the full assistant. Billing (RevenueCat) is Phase 15 — this screen is the product surface.</p>
        <ul style={{ lineHeight: 2 }}>
          {features.map((f) => <li key={f}><span className="check">✓</span>{f}</li>)}
        </ul>
        <button className="btn btn-primary" style={{ background: "linear-gradient(180deg,#f5b942,#d97706)", marginTop: 8 }}>
          Upgrade now
        </button>
      </div>
    </div>
  );
}
