import { useEffect, useState } from "react";
import { apiUrl, authHeaders, getAuth, isAdmin } from "../auth";

const emptyForm = { firstname: "", lastname: "", email: "" };

function Contact() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const signedIn = getAuth() !== null;

  const load = async () => {
    try {
      const res = await fetch(apiUrl("/api/contacts"), { headers: authHeaders() });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Could not load contacts"); return; }
      setItems(data);
    } catch (err) {
      setError("Could not reach the server");
    }
  };

  useEffect(() => { if (signedIn) load(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const url = editingId ? apiUrl("/api/contacts/" + editingId) : apiUrl("/api/contacts");
    const method = editingId ? "PUT" : "POST";
    const res = await fetch(url, { method, headers: authHeaders(), body: JSON.stringify(form) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setError(data.error || "Save failed"); return; }
    setForm(emptyForm);
    setEditingId(null);
    load();
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      firstname: item.firstname || "",
      lastname: item.lastname || "",
      email: item.email || "",
    });
  };

  const handleDelete = async (id) => {
    const res = await fetch(apiUrl("/api/contacts/" + id), { method: "DELETE", headers: authHeaders() });
    if (!res.ok) { setError("Delete failed"); return; }
    load();
  };

  return (
    <main className="records-page">
      <h2>Contact</h2>
      {error && <p className="form-error">{error}</p>}

      {!signedIn && <p>Please sign in to view contacts.</p>}

      {isAdmin() && (
        <form className="record-form" onSubmit={handleSubmit}>
          <h3>{editingId ? "Edit contact" : "Add a contact"}</h3>
          <label>First name <input name="firstname" value={form.firstname} onChange={handleChange} required /></label>
          <label>Last name <input name="lastname" value={form.lastname} onChange={handleChange} required /></label>
          <label>Email <input name="email" type="email" value={form.email} onChange={handleChange} required /></label>
          <button type="submit">{editingId ? "Save changes" : "Add"}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
        </form>
      )}

      <div className="record-list">
        {items.map((item) => (
          <div className="record-card" key={item._id}>
            <h3>{item.firstname} {item.lastname}</h3>
            <p>{item.email}</p>
            {isAdmin() && (
              <div className="record-actions">
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item._id)}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

export default Contact;