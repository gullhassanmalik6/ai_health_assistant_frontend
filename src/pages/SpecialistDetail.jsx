import { Link, useNavigate, useParams } from "react-router-dom";
import { SPECIALISTS } from "../data";
import { pushVisit } from "../api";
import { useEffect } from "react";

export default function SpecialistDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const spec = SPECIALISTS.find((s) => s.id === id) || SPECIALISTS[1];

  useEffect(() => {
    pushVisit({ id: spec.id, name: spec.name, icon: spec.icon, kind: "specialist" });
  }, [spec]);

  return (
    <div className="main">
      <button className="btn btn-text" onClick={() => nav(-1)}>← Back</button>
      <div className="hero-ai" style={{ marginTop: 12 }}>
        <div>
          <div className="avatar" style={{ background: spec.color, fontSize: 28 }}>{spec.icon}</div>
          <h2 style={{ color: "#fff", marginTop: 12 }}>{spec.name}</h2>
          <p>{spec.blurb}</p>
        </div>
      </div>
      <div className="grid-4" style={{ marginBottom: 16 }}>
        <div className="card">Available 24/7</div>
        <div className="card">AI powered answers</div>
        <div className="card">Private & secure</div>
        <div className="card">Profile-aware later</div>
      </div>
      <h3>Common concerns</h3>
      {spec.concerns.map((c) => (
        <Link key={c} className="list-row" to={`/app/chat?specialist=${spec.id}&q=${encodeURIComponent(c)}`}>
          <span>{c}</span><span>›</span>
        </Link>
      ))}
      <Link className="btn btn-primary" style={{ marginTop: 18 }} to={`/app/chat?specialist=${spec.id}`}>
        Chat with {spec.name}
      </Link>
    </div>
  );
}
