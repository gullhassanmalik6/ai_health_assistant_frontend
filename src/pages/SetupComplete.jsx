import { useNavigate } from "react-router-dom";

export default function SetupComplete() {
  const nav = useNavigate();
  return (
    <div className="splash">
      <div>
        <div style={{ width: 92, height: 92, borderRadius: "50%", background: "#16a34a", margin: "0 auto 18px", display: "grid", placeItems: "center", fontSize: 42 }}>✓</div>
        <h1>You’re All Set!</h1>
        <p style={{ opacity: 0.85 }}>Your personal health assistant is ready to help you.</p>
        <div className="card" style={{ textAlign: "left", margin: "24px auto", maxWidth: 360, color: "#10203a" }}>
          <p>💬 Ask health questions</p>
          <p>📄 Analyze reports</p>
          <p>📈 Track your health</p>
        </div>
        <button className="btn btn-primary" style={{ maxWidth: 360 }} onClick={() => nav("/app/home")}>Go to Home</button>
      </div>
    </div>
  );
}
