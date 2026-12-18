import { useState } from "react";
import { apiUrl, saveAuth } from "../auth";

function SignUp() {
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(apiUrl("/api/users"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed");
        return;
      }
      window.location.assign("/signin");
    } catch (err) {
      setError("Could not reach the server");
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Sign Up</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <label>Name <input name="name" value={values.name} onChange={handleChange} required /></label>
      <label>Email <input name="email" type="email" value={values.email} onChange={handleChange} required /></label>
      <label>Password <input name="password" type="password" value={values.password} onChange={handleChange} required /></label>
      <button type="submit">Sign In</button>
    </form>
  );
}
export default SignUp;