import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Field, Logo } from "../components/ui";
import { api } from "../api";
import { useAuth } from "../auth";

export default function Login() {
  const nav = useNavigate();
  const { applyAuthPayload, enterDemo } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await api.login({ email, password });
      const user = await applyAuthPayload(res.data);
      nav(user.profile_completed ? "/app/home" : "/profile-setup");
    } catch (err) {
      setError(err.message || "Unable to login. Check the API or use preview mode.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-promo">
        <Logo />
        <div>
          <h1>Welcome back to clearer, calmer care.</h1>
          <p style={{ opacity: 0.8, maxWidth: 420 }}>
            Sign in to your AI Doctor account. Identity is verified by Firebase; your health profile lives safely on the API.
          </p>
        </div>
        <p style={{ opacity: 0.7 }}>Smarter Care. Healthier You.</p>
      </div>
      <div className="auth-panel">
        <Logo light />
        <h2 style={{ marginTop: 28 }}>Welcome Back!</h2>
        <p className="lead">Login to your AI Doctor account.</p>
        {error && <div className="error-banner">{error}</div>}
        <form onSubmit={submit}>
          <Field label="Email or Phone">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
          </Field>
          <Field label="Password">
            <div style={{ position: "relative" }}>
              <input type={show ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} />
              <button type="button" className="btn btn-text" style={{ position: "absolute", right: 12, top: 12 }} onClick={() => setShow(!show)}>
                {show ? "Hide" : "Show"}
              </button>
            </div>
          </Field>
          <div style={{ textAlign: "right", marginBottom: 16 }}>
            <Link to="/forgot-password" className="btn btn-text">Forgot Password?</Link>
          </div>
          <button className="btn btn-primary" disabled={busy}>{busy ? "Signing in…" : "Login"}</button>
        </form>
        <p className="hint" style={{ textAlign: "center", margin: "18px 0 8px" }}>or continue with</p>
        <div className="social-row">
          <button className="social" type="button" title="Google" onClick={() => setError("Google sign-in uses a Firebase ID token from the client SDK.")}>G</button>
          <button className="social" type="button" title="Apple" onClick={() => setError("Apple sign-in uses a Firebase ID token from the client SDK.")}></button>
          <button className="social" type="button" title="Preview" onClick={() => { enterDemo(); nav("/app/home"); }}>▶</button>
        </div>
        <p style={{ textAlign: "center", marginTop: 22 }}>
          Don’t have an account? <Link to="/signup" className="btn btn-text">Sign Up</Link>
        </p>
        <p style={{ textAlign: "center" }}>
          <button className="btn btn-text" onClick={() => { enterDemo(); nav("/app/home"); }}>Explore the dashboard in preview mode</button>
        </p>
      </div>
    </div>
  );
}
