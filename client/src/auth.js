// Helpers for the signed-in user: the token and user details are kept in the browser
// In development the API runs on port 3000; once deployed, React and the API share one address.
const API = import.meta.env.DEV ? "http://localhost:3000" : "";

export const apiUrl = (path) => API + path;

export function saveAuth(data) {            // data = { token, user }
  localStorage.setItem("auth", JSON.stringify(data));
}

export function getAuth() {
  const saved = localStorage.getItem("auth");
  return saved ? JSON.parse(saved) : null;
}

export function clearAuth() {
  localStorage.removeItem("auth");
}

export function isAdmin() {
  const auth = getAuth();
  return auth !== null && auth.user.role === "admin";
}

export function authHeaders() {
  const auth = getAuth();
  return {
    "Content-Type": "application/json",
    ...(auth ? { Authorization: "Bearer " + auth.token } : {}),
  };
}