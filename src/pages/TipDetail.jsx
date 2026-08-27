import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { TIPS } from "../data";
import { pushVisit } from "../api";

export default function TipDetail() {
  const { id } = useParams();
  const tip = TIPS.find((t) => t.id === id) || TIPS[0];
  useEffect(() => {
    pushVisit({ id: tip.id, name: tip.title, icon: "💡", kind: "tip" });
  }, [tip]);

  return (
    <div className="main">
      <div className="tip-hero" style={{ backgroundImage: `linear-gradient(180deg, rgba(7,20,51,.1), rgba(7,20,51,.55)), url(${tip.image})` }}>
        {tip.title}
      </div>
      <div className="card" style={{ marginTop: -28, position: "relative" }}>
        <p>{tip.body}</p>
        <p className="hint">Educational guidance only — not a medical diagnosis.</p>
        <Link className="btn btn-primary" to="/app/tips">More health tips</Link>
      </div>
    </div>
  );
}
