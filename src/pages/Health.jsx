import { Link } from "react-router-dom";
import { useAuth } from "../auth";
import { TIPS } from "../data";

export default function Health() {
  const { user } = useAuth();
  const score = user?.profile_completion_percentage ? Math.min(96, 55 + Math.round(user.profile_completion_percentage * 0.4)) : 82;

  return (
    <div className="main">
      <h2>Daily health insight</h2>
      <div className="card gauge-wrap">
        <div className="gauge" style={{ "--p": score }}>
          <div>
            <strong style={{ fontSize: 36 }}>{score}</strong>
            <div className="hint">{score >= 80 ? "Good" : "Building"}</div>
          </div>
        </div>
        <div>
          <h3>Health score</h3>
          <p className="lead">Based on your profile completeness for now. Activity and vitals land in later phases.</p>
          <Link className="btn btn-primary" style={{ width: "auto" }} to="/profile-setup">Improve score</Link>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Today’s insight</h3>
        <p>{TIPS[1].summary}</p>
        <Link to={`/app/tips/${TIPS[1].id}`} className="btn btn-text">Read more</Link>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Symptom checker</h3>
        <p className="hint">Full guided triage is Phase 8. For now, start with a specialist chat.</p>
        <Link className="btn btn-primary" to="/app/specialists">Browse specialists</Link>
      </div>
    </div>
  );
}
