import { useState } from "react";
import { apiUrl, saveAuth } from "../auth";

function SignIn() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(apiUrl("/auth/signin"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed");
        return;
      }
      saveAuth(data);                 // keeps the token and the user (with role)
      window.location.assign("/");    // reload so the Navbar shows the signed-in state
    } catch (err) {
      setError("Could not reach the server");
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Sign In</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <label>Email <input name="email" type="email" value={values.email} onChange={handleChange} required /></label>
      <label>Password <input name="password" type="password" value={values.password} onChange={handleChange} required /></label>
      <button type="submit">Sign In</button>
    </form>
  );
}
export default SignIn;