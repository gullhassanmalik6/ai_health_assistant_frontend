import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Field, Logo } from "../components/ui";
import { api, isDemo } from "../api";
import { useAuth } from "../auth";

const BLOOD = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function ProfileSetup() {
  const nav = useNavigate();
  const { user, refreshMe } = useAuth();
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    date_of_birth: "",
    gender: "female",
    height: "168",
    weight: "62",
    blood_group: "O+",
    allergies: "",
    diseases: "",
    emergency_contact_name: "",
    emergency_contact_phone: "",
  });

  function set(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function finish() {
    setError("");
    setBusy(true);
    try {
      if (!isDemo()) {
        await api.patchMe({ name: form.name, onboarding_completed: true });
        await api.putProfile({
          name: form.name,
          gender: form.gender,
          date_of_birth: form.date_of_birth || null,
          height: { value: Number(form.height), unit: "cm" },
          weight: { value: Number(form.weight), unit: "kg" },
          blood_group: form.blood_group,
          emergency_contact_name: form.emergency_contact_name || null,
          emergency_contact_phone: form.emergency_contact_phone || null,
        });
        const allergies = form.allergies.split(",").map((s) => s.trim()).filter(Boolean);
        for (const name of allergies) {
          await api.addAllergy({ allergy_name: name, severity: "unknown" });
        }
        const diseases = form.diseases.split(",").map((s) => s.trim()).filter(Boolean);
        for (const name of diseases) {
          await api.addCondition({ condition_name: name, status: "active" });
        }
        await refreshMe();
      }
      nav("/setup-complete");
    } catch (err) {
      setError(err.message || "Could not save profile.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-promo">
        <Logo />
        <div>
          <h1>Tell us a little about you.</h1>
          <p style={{ opacity: 0.8 }}>Phase 1 profile data later becomes context for AI Doctor, reports, and emergency guidance.</p>
        </div>
      </div>
      <div className="auth-panel">
        <p className="hint">Step {step}/3</p>
        <div className="progress"><span style={{ width: `${(step / 3) * 100}%` }} /></div>
        {error && <div className="error-banner">{error}</div>}

        {step === 1 && (
          <>
            <h2>Basic info</h2>
            <div style={{ width: 88, height: 88, borderRadius: "50%", background: "#e8efff", display: "grid", placeItems: "center", margin: "8px 0 18px", fontSize: 32 }}>📷</div>
            <Field label="Full Name">
              <input value={form.name} onChange={(e) => set("name", e.target.value)} />
            </Field>
            <Field label="Date of Birth">
              <input type="date" value={form.date_of_birth} onChange={(e) => set("date_of_birth", e.target.value)} />
            </Field>
            <label style={{ fontSize: 13, fontWeight: 700 }}>Gender</label>
            <div className="gender-row" style={{ margin: "8px 0 18px" }}>
              {["female", "male", "other"].map((g) => (
                <button key={g} type="button" className={`chip ${form.gender === g ? "on" : ""}`} onClick={() => set("gender", g)}>
                  {g[0].toUpperCase() + g.slice(1)}
                </button>
              ))}
            </div>
            <button className="btn btn-primary" onClick={() => setStep(2)}>Next</button>
          </>
        )}

        {step === 2 && (
          <>
            <h2>Health information</h2>
            <div className="two">
              <Field label="Height (cm)">
                <input type="number" value={form.height} onChange={(e) => set("height", e.target.value)} />
              </Field>
              <Field label="Weight (kg)">
                <input type="number" value={form.weight} onChange={(e) => set("weight", e.target.value)} />
              </Field>
            </div>
            <Field label="Blood Group">
              <select value={form.blood_group} onChange={(e) => set("blood_group", e.target.value)}>
                {BLOOD.map((b) => <option key={b}>{b}</option>)}
              </select>
            </Field>
            <Field label="Allergies">
              <input placeholder="Dust, Pollen" value={form.allergies} onChange={(e) => set("allergies", e.target.value)} />
            </Field>
            <Field label="Existing diseases">
              <input placeholder="Optional" value={form.diseases} onChange={(e) => set("diseases", e.target.value)} />
            </Field>
            <div className="two">
              <button className="btn btn-ghost" onClick={() => setStep(1)}>Back</button>
              <button className="btn btn-primary" onClick={() => setStep(3)}>Next</button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2>Emergency contact</h2>
            <Field label="Contact Name">
              <input value={form.emergency_contact_name} onChange={(e) => set("emergency_contact_name", e.target.value)} />
            </Field>
            <Field label="Phone Number">
              <input placeholder="+14155552671" value={form.emergency_contact_phone} onChange={(e) => set("emergency_contact_phone", e.target.value)} />
            </Field>
            <div className="card" style={{ marginBottom: 16 }}>
              <p>✅ Profile saved locally after you continue</p>
              <p>✅ Personalized experience</p>
              <p>✅ Smarter health insights</p>
            </div>
            <div className="two">
              <button className="btn btn-ghost" onClick={() => setStep(2)}>Back</button>
              <button className="btn btn-primary" disabled={busy} onClick={finish}>{busy ? "Saving…" : "Get Started"}</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
