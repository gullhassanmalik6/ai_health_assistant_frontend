import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SPECIALISTS } from "../data";
import { useAuth } from "../auth";

export default function Chat() {
  const { user } = useAuth();
  const [params] = useSearchParams();
  const spec = SPECIALISTS.find((s) => s.id === params.get("specialist")) || SPECIALISTS[0];
  const preset = params.get("q");
  const [input, setInput] = useState(preset || "");
  const [messages, setMessages] = useState(() => [
    {
      role: "assistant",
      text: `Hi ${user?.name?.split(" ")[0] || "there"}. I’m ${spec.name}. I can talk through common questions. Full AI replies ship in Phase 3 — I’ll share educational guidance only, not a diagnosis.`,
    },
  ]);

  const canned = useMemo(
    () => ({
      default: `${spec.blurb} If this feels urgent, especially chest pain, trouble breathing, or fainting, use Emergency and call local services. Otherwise tell me what you’re noticing, for how long, and any medicines or allergies.`,
    }),
    [spec],
  );

  function send(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [
      ...m,
      { role: "user", text },
      { role: "assistant", text: canned.default },
    ]);
    setInput("");
  }

  return (
    <div className="main" style={{ display: "grid", gridTemplateRows: "auto 1fr auto", minHeight: "calc(100vh - 40px)" }}>
      <div>
        <p className="hint">{spec.icon} {spec.name}</p>
        <h2>AI Health Assistant</h2>
      </div>
      <div className="card" style={{ overflow: "auto", margin: "12px 0" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ margin: "10px 0", textAlign: m.role === "user" ? "right" : "left" }}>
            <span style={{ display: "inline-block", maxWidth: "80%", background: m.role === "user" ? "#2f6bff" : "#eef3ff", color: m.role === "user" ? "#fff" : "#10203a", padding: "10px 14px", borderRadius: 16 }}>
              {m.text}
            </span>
          </div>
        ))}
      </div>
      <div className="pills" style={{ marginBottom: 10 }}>
        {spec.concerns.map((c) => (
          <button key={c} className="pill" onClick={() => setInput(c)}>{c}</button>
        ))}
      </div>
      <form onSubmit={send} className="search-box">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Describe what’s going on…" />
        <button className="btn btn-primary" style={{ width: "auto" }}>Send</button>
      </form>
    </div>
  );
}
