import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Robot } from "../components/ui";
import { markOnboarded } from "../api";

const slides = [
  {
    title: "Your AI Health Companion",
    text: "Get instant health answers anytime, anywhere.",
    art: "robot",
  },
  {
    title: "Understand Your Reports with AI",
    text: "Upload lab reports, prescriptions and get smart analysis.",
    art: "report",
  },
  {
    title: "Track & Improve Your Health",
    text: "Monitor vitals, get tips and live a healthier life.",
    art: "track",
  },
];

export default function Onboarding() {
  const [i, setI] = useState(0);
  const nav = useNavigate();
  const slide = slides[i];

  function finish() {
    markOnboarded();
    nav("/signup");
  }

  return (
    <div className="onboard-wrap">
      <div className="onboard-art">
        {slide.art === "robot" && <Robot />}
        {slide.art === "report" && (
          <div className="card" style={{ width: 260, textAlign: "center" }}>
            <div style={{ fontSize: 48 }}>📋</div>
            <h3>Lab Report</h3>
            <p className="hint">AI highlights what matters.</p>
          </div>
        )}
        {slide.art === "track" && (
          <div className="card" style={{ width: 280 }}>
            <div className="gauge" style={{ "--p": 92 }}>
              <div>
                <strong style={{ fontSize: 28 }}>92</strong>
                <div className="hint">Excellent</div>
              </div>
            </div>
            <p>Heart 72 · Steps 8,542 · Sleep 7h 30m</p>
          </div>
        )}
      </div>
      <div className="onboard-copy">
        <p className="hint">PHASE 1 · ONBOARDING</p>
        <h2>{slide.title}</h2>
        <p className="lead">{slide.text}</p>
        <div className="dots">
          {slides.map((_, idx) => (
            <span key={idx} className={`dot ${idx === i ? "on" : ""}`} />
          ))}
        </div>
        {i < slides.length - 1 ? (
          <button className="btn btn-primary" onClick={() => setI(i + 1)}>Next</button>
        ) : (
          <button className="btn btn-primary" onClick={finish}>Get Started</button>
        )}
        <button className="btn btn-text" style={{ marginTop: 16 }} onClick={finish}>Skip</button>
      </div>
    </div>
  );
}
