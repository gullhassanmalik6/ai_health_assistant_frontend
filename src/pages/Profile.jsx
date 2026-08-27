import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function ProfilePage() {
  const { user, signOut, demo } = useAuth();
  const nav = useNavigate();

  async function out() {
    await signOut();
    nav("/login");
  }

  return (
    <div className="main">
      <h2>Profile</h2>
      <div className="card">
        <h3>{user?.name || "Guest"}</h3>
        <p className="hint">{user?.email || "No email"} {demo ? "· preview mode" : ""}</p>
        <p>Provider: {user?.auth_provider || "demo"} · Guest: {String(Boolean(user?.is_guest))}</p>
        <p>Profile completion: {user?.profile_completion_percentage ?? 0}%</p>
      </div>
      <div className="card" style={{ marginTop: 12 }}>
        <Link className="list-row" to="/profile-setup"><span>Edit health profile</span><span>›</span></Link>
        <Link className="list-row" to="/app/premium"><span>Go Premium</span><span>›</span></Link>
        <Link className="list-row" to="/app/emergency"><span>Emergency access</span><span>›</span></Link>
      </div>
      <button className="btn btn-ghost" style={{ marginTop: 16 }} onClick={out}>Log out</button>
    </div>
  );
}
