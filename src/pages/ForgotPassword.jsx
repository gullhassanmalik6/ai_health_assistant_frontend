import { useState } from "react";
import { Link } from "react-router-dom";
import { Field, Logo } from "../components/ui";
import { api } from "../api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await api.forgot(email);
      setMessage(res.message);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-promo">
        <Logo />
        <h1>Reset access, without leaking whether an account exists.</h1>
      </div>
      <div className="auth-panel">
        <h2>Forgot Password?</h2>
        <p className="lead">We’ll send reset instructions if the account exists.</p>
        {error && <div className="error-banner">{error}</div>}
        {message && <div className="success-banner">{message}</div>}
        <form onSubmit={submit}>
          <Field label="Email">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <button className="btn btn-primary">Send instructions</button>
        </form>
        <p style={{ marginTop: 18 }}><Link to="/login" className="btn btn-text">Back to login</Link></p>
      </div>
    </div>
  );
}
