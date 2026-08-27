export default function Emergency() {
  return (
    <div className="main">
      <div className="sos-hero">
        <p>EMERGENCY ACCESS</p>
        <h2 style={{ color: "#fff" }}>Need help right now?</h2>
        <button className="sos-btn" onClick={() => window.location.assign("tel:112")}>SOS</button>
        <p>This assistant is not a replacement for emergency services.</p>
      </div>
      <div className="grid-4" style={{ marginTop: 16 }}>
        <a className="q-card sos" href="tel:112"><div className="icon">📞</div>Call 112 / 911</a>
        <a className="q-card" href="https://www.google.com/maps/search/hospital+near+me" target="_blank" rel="noreferrer"><div className="icon">🏥</div>Nearest hospital</a>
        <div className="q-card"><div className="icon">🩹</div>First aid<br /><span className="hint">CPR, bleeding, burns — call emergency first.</span></div>
        <a className="q-card" href="sms:"><div className="icon">📍</div>Share location</a>
      </div>
      <p className="hint" style={{ marginTop: 16 }}>
        Educational assistance only. If you think you have a medical emergency, call local emergency services immediately.
      </p>
    </div>
  );
}
