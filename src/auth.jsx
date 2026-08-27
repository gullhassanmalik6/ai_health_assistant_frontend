import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, clearSession, getCachedUser, getToken, isDemo, setDemo, setSession } from "./api";

const AuthContext = createContext(null);

const DEMO_USER = {
  id: "demo",
  name: "Humaira",
  email: "humaira@demo.local",
  is_guest: true,
  onboarding_completed: true,
  profile_completed: false,
  profile_completion_percentage: 40,
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getCachedUser());
  const [ready, setReady] = useState(false);
  const [demo, setDemoFlag] = useState(isDemo());

  useEffect(() => {
    (async () => {
      if (isDemo()) {
        setUser(getCachedUser() || DEMO_USER);
        setDemoFlag(true);
        setReady(true);
        return;
      }
      if (!getToken()) {
        setReady(true);
        return;
      }
      try {
        const res = await api.me();
        setUser(res.data);
        setSession(getToken(), res.data);
      } catch {
        clearSession();
        setUser(null);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const value = useMemo(
    () => ({
      user,
      ready,
      demo,
      setUser,
      async applyAuthPayload(payload) {
        const token = payload?.tokens?.id_token;
        const nextUser = payload?.user || payload;
        setSession(token, nextUser);
        setDemo(false);
        setDemoFlag(false);
        setUser(nextUser);
        return nextUser;
      },
      enterDemo(name = "Humaira") {
        const next = { ...DEMO_USER, name };
        setDemo(true);
        setDemoFlag(true);
        setSession("demo-token", next);
        setUser(next);
      },
      async refreshMe() {
        if (isDemo()) return user;
        const res = await api.me();
        setUser(res.data);
        setSession(getToken(), res.data);
        return res.data;
      },
      async signOut() {
        try {
          if (!isDemo() && getToken()) await api.logout();
        } catch {
          /* still clear locally */
        }
        clearSession();
        setDemoFlag(false);
        setUser(null);
      },
    }),
    [user, ready, demo],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
