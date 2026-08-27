import { useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, SPECIALISTS, TOOLS } from "../data";

export default function Specialists() {
  const [tab, setTab] = useState("all");
  const list = SPECIALISTS.filter((s) => tab === "all" || s.category === tab);

  return (
    <div className="main">
      <h2>All specialists</h2>
      <p className="lead">AI specialties first. Human referrals stay a later-phase option.</p>
      <div className="card" style={{ marginBottom: 16 }}>
        <h3>All categories</h3>
        {TOOLS.map((t) => (
          <Link key={t.id} to={t.to} className="list-row">
            <span>{t.icon} {t.name}</span>
            <span>›</span>
          </Link>
        ))}
      </div>
      <div className="tabs">
        {CATEGORIES.map((c) => (
          <button key={c.id} className={`tab ${tab === c.id ? "on" : ""}`} onClick={() => setTab(c.id)}>{c.label}</button>
        ))}
      </div>
      <div className="cat-grid">
        {list.map((s) => (
          <Link key={s.id} className="cat" to={`/app/specialists/${s.id}`}>
            <div style={{ fontSize: 28 }}>{s.icon}</div>
            {s.short}
          </Link>
        ))}
      </div>
    </div>
  );
}
