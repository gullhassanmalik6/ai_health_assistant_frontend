import { Link } from "react-router-dom";
import { useAuth } from "../auth";
import { Robot } from "../components/ui";
import { SPECIALISTS, TIPS } from "../data";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 18) return "Good Afternoon";
  return "Good Evening";
}

export default function Home() {
  const { user } = useAuth();
  const first = (user?.name || "there").split(" ")[0];
  const tip = TIPS[0];

  return (
    <div className="main">
      <div className="topbar">
        <div>
          <h2>{greeting()}, {first} 👋</h2>
          <p className="hint">Your personal health assistant is online.</p>
        </div>
        <Link className="bell" to="/app/premium">🔔<b /></Link>
      </div>

      <div className="hero-ai">
        <div>
          <p className="hint" style={{ color: "#dbeafe" }}>AI HEALTH ASSISTANT</p>
          <h2 style={{ color: "#fff" }}>Need a second look at a symptom?</h2>
          <p>Chat 24/7. Private, calm, and designed around your profile.</p>
          <Link to="/app/chat" className="btn btn-ghost" style={{ width: "auto", marginTop: 12 }}>Start Chat</Link>
        </div>
        <Robot />
      </div>

      <Link to="/app/search" className="search-box" style={{ textDecoration: "none" }}>
        <span>🔎</span>
        <input readOnly placeholder="Search specialists or health topics" />
      </Link>

      <div className="grid-4">
        <Link className="q-card" to="/app/health"><div className="icon">🔍</div>Symptom Checker</Link>
        <Link className="q-card" to="/app/premium"><div className="icon">📄</div>Upload Report</Link>
        <Link className="q-card" to="/app/health"><div className="icon">📈</div>Health Dashboard</Link>
        <Link className="q-card sos" to="/app/emergency"><div className="icon">🚨</div>Emergency</Link>
      </div>

      <div className="section-title">
        <h3>Top specialists</h3>
        <Link to="/app/specialists">See all</Link>
      </div>
      <div className="h-scroll">
        {SPECIALISTS.slice(0, 6).map((s) => (
          <Link className="spec" key={s.id} to={`/app/specialists/${s.id}`}>
            <div className="avatar" style={{ background: s.color }}>{s.icon}</div>
            <strong>{s.short}</strong>
            <div className="online">● Online</div>
          </Link>
        ))}
      </div>

      <div className="section-title">
        <h3>Health tip of the day</h3>
        <Link to="/app/tips">More</Link>
      </div>
      <Link to={`/app/tips/${tip.id}`} className="card" style={{ display: "flex", gap: 16, textDecoration: "none", color: "inherit" }}>
        <div style={{ width: 92, height: 92, borderRadius: 16, background: "#dbeafe", display: "grid", placeItems: "center", fontSize: 36 }}>💧</div>
        <div>
          <strong>{tip.title}</strong>
          <p className="hint">{tip.summary}</p>
        </div>
      </Link>
    </div>
  );
}
