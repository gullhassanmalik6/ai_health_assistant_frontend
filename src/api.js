const TOKEN_KEY = "aidoctor.token";
const USER_KEY = "aidoctor.user";
const ONBOARD_KEY = "aidoctor.onboarded";
const VISIT_KEY = "aidoctor.visits";
const DEMO_KEY = "aidoctor.demo";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setSession(token, user) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(DEMO_KEY);
}

export function getCachedUser() {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function markOnboarded() {
  localStorage.setItem(ONBOARD_KEY, "1");
}

export function hasOnboarded() {
  return localStorage.getItem(ONBOARD_KEY) === "1";
}

export function setDemo(on) {
  if (on) localStorage.setItem(DEMO_KEY, "1");
  else localStorage.removeItem(DEMO_KEY);
}

export function isDemo() {
  return localStorage.getItem(DEMO_KEY) === "1";
}

export function pushVisit(item) {
  const items = getVisits().filter((v) => v.id !== item.id);
  items.unshift({ ...item, at: new Date().toISOString() });
  localStorage.setItem(VISIT_KEY, JSON.stringify(items.slice(0, 20)));
}

export function getVisits() {
  try {
    return JSON.parse(localStorage.getItem(VISIT_KEY) || "[]");
  } catch {
    return [];
  }
}

async function request(path, { method = "GET", body, token } = {}) {
  const headers = { "Content-Type": "application/json" };
  const auth = token ?? getToken();
  if (auth) headers.Authorization = `Bearer ${auth}`;
  const res = await fetch(path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  let payload = null;
  try {
    payload = await res.json();
  } catch {
    payload = null;
  }
  if (!res.ok) {
    const err = new Error(payload?.message || "Request failed");
    err.status = res.status;
    err.code = payload?.error_code;
    err.details = payload?.details;
    throw err;
  }
  return payload;
}

export const api = {
  register: (body) => request("/api/v1/auth/register", { method: "POST", body }),
  login: (body) => request("/api/v1/auth/login", { method: "POST", body }),
  guest: () => request("/api/v1/auth/guest", { method: "POST", body: {} }),
  forgot: (email) => request("/api/v1/auth/forgot-password", { method: "POST", body: { email } }),
  logout: () => request("/api/v1/auth/logout", { method: "POST" }),
  me: () => request("/api/v1/users/me"),
  patchMe: (body) => request("/api/v1/users/me", { method: "PATCH", body }),
  getProfile: () => request("/api/v1/profile"),
  putProfile: (body) => request("/api/v1/profile", { method: "PUT", body }),
  patchProfile: (body) => request("/api/v1/profile", { method: "PATCH", body }),
  completion: () => request("/api/v1/profile/completion"),
  addAllergy: (body) => request("/api/v1/profile/allergies", { method: "POST", body }),
  addCondition: (body) => request("/api/v1/profile/conditions", { method: "POST", body }),
};
