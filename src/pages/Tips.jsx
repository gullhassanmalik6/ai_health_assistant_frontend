import { Link } from "react-router-dom";
import { TIPS } from "../data";

export default function Tips() {
  return (
    <div className="main">
      <h2>Health tips</h2>
      <p className="lead">Small habits, explained calmly.</p>
      {TIPS.map((t) => (
        <Link key={t.id} to={`/app/tips/${t.id}`} className="card" style={{ display: "block", marginBottom: 12, textDecoration: "none", color: "inherit" }}>
          <strong>{t.title}</strong>
          <p className="hint">{t.summary}</p>
        </Link>
      ))}
    </div>
  );
}
