import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Logo } from "../components/ui";
import { useAuth } from "../auth";
import { hasOnboarded } from "../api";

export default function Splash() {
  const nav = useNavigate();
  const { user, ready } = useAuth();

  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => {
      if (user) nav(user.profile_completed ? "/app/home" : "/profile-setup", { replace: true });
      else nav(hasOnboarded() ? "/login" : "/onboarding", { replace: true });
    }, 1600);
    return () => clearTimeout(t);
  }, [ready, user, nav]);

  return (
    <div className="splash">
      <div>
        <Logo />
        <h1 style={{ marginTop: 28 }}>AI Doctor</h1>
        <p style={{ opacity: 0.85 }}>Smarter Care. Healthier You.</p>
        <div className="spinner" />
      </div>
      <svg className="pulse-wave" viewBox="0 0 1200 200" fill="none">
        <path d="M0 110 H180 L210 40 L250 160 L290 80 L330 120 H520 L560 30 L610 170 L650 90 H1200" stroke="#4ea2ff" strokeWidth="6" />
      </svg>
    </div>
  );
}
