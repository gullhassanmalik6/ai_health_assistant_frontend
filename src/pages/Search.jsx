import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { POPULAR, SPECIALISTS } from "../data";

export default function Search() {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const n = q.trim().toLowerCase();
    if (!n) return SPECIALISTS;
    return SPECIALISTS.filter((s) =>
      [s.name, s.short, s.blurb, ...s.concerns].join(" ").toLowerCase().includes(n),
    );
  }, [q]);

  return (
    <div className="main">
      <h2>Search specialists</h2>
      <div className="search-box">
        <span>🔎</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cardiologist, skin allergy, back pain…" autoFocus />
      </div>
      <h3>Popular searches</h3>
      <div className="pills" style={{ marginBottom: 18 }}>
        {POPULAR.map((p) => (
          <button key={p} className="pill" onClick={() => setQ(p)}>{p}</button>
        ))}
      </div>
      <h3>Recommended for you</h3>
      {results.map((s) => (
        <Link key={s.id} to={`/app/specialists/${s.id}`} className="list-row">
          <span>{s.icon} {s.name}</span>
          <span className="online">Online</span>
        </Link>
      ))}
      {results.length === 0 && <p className="hint">No matches. Try a specialty or a symptom word.</p>}
    </div>
  );
}
