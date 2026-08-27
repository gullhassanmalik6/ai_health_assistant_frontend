import { Link } from "react-router-dom";
import { getVisits } from "../api";

function when(iso) {
  const d = new Date(iso);
  const diff = Date.now() - d.getTime();
  if (diff < 60_000) return "Just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60000)} min ago`;
  return d.toLocaleString([], { hour: "numeric", minute: "2-digit", day: "numeric", month: "short" });
}

export default function Recent() {
  const visits = getVisits();
  return (
    <div className="main">
      <div className="section-title">
        <h2>Recently visited</h2>
      </div>
      {visits.length === 0 && <p className="hint">Visit a specialist or tip and it will show up here.</p>}
      {visits.map((v) => (
        <Link key={v.id + v.at} to={v.kind === "tip" ? `/app/tips/${v.id}` : `/app/specialists/${v.id}`} className="list-row">
          <span>{v.icon} {v.name}</span>
          <span className="hint">{when(v.at)}</span>
        </Link>
      ))}
    </div>
  );
}
