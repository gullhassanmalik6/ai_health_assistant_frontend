import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Field, Logo } from "../components/ui";
import { api } from "../api";
import { useAuth } from "../auth";

export default function Signup() {
  const nav = useNavigate();
  const { applyAuthPayload, enterDemo } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", terms: false });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function set(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!form.terms) return setError("Please accept the Privacy Policy and Terms.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    if (form.password.length < 8) return setError("Password must be at least 8 characters.");
    setBusy(true);
    try {
      const res = await api.register({ name: form.name, email: form.email, password: form.password });
      await applyAuthPayload(res.data);
      nav("/profile-setup");
    } catch (err) {
      setError(err.message || "Could not create the account.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-promo">
        <Logo />
        <div>
          <h1>Join the future of smart healthcare.</h1>
          <p style={{ opacity: 0.8 }}>Create an account. We never store your password in our database.</p>
        </div>
      </div>
      <div className="auth-panel">
        <h2>Create Account</h2>
        <p className="lead">Your personal health assistant starts here.</p>
        {error && <div className="error-banner">{error}</div>}
        <form onSubmit={submit}>
          <Field label="Full Name">
            <input required value={form.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
          <Field label="Email">
            <input type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} />
          </Field>
          <Field label="Password">
            <input type="password" required value={form.password} onChange={(e) => set("password", e.target.value)} />
          </Field>
          <Field label="Confirm Password">
            <input type="password" required value={form.confirm} onChange={(e) => set("confirm", e.target.value)} />
          </Field>
          <label className="hint" style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <input type="checkbox" checked={form.terms} onChange={(e) => set("terms", e.target.checked)} />
            I agree to the Privacy Policy and Terms & Conditions.
          </label>
          <button className="btn btn-primary" disabled={busy}>{busy ? "Creating…" : "Create Account"}</button>
        </form>
        <p style={{ textAlign: "center", marginTop: 22 }}>
          Already have an account? <Link to="/login" className="btn btn-text">Login</Link>
        </p>
        <p style={{ textAlign: "center" }}>
          <button className="btn btn-text" onClick={() => { enterDemo(form.name || "Humaira"); nav("/profile-setup"); }}>
            Continue as guest preview
          </button>
        </p>
      </div>
    </div>
  );
}
