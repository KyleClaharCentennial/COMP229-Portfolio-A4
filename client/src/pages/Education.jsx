import { useEffect, useState } from "react";
import { apiUrl, authHeaders, getAuth, isAdmin } from "../auth";

const emptyForm = { title: "", firstname: "", lastname: "", email: "", completion: "", description: "" };

function Education() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const signedIn = getAuth() !== null;

  const load = async () => {
    try {
      const res = await fetch(apiUrl("/api/qualifications"), { headers: authHeaders() });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Could not load records"); return; }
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
    const url = editingId ? apiUrl("/api/qualifications/" + editingId) : apiUrl("/api/qualifications");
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
      title: item.title || "",
      firstname: item.firstname || "",
      lastname: item.lastname || "",
      email: item.email || "",
      completion: item.completion ? item.completion.substring(0, 10) : "",
      description: item.description || "",
    });
  };

  const handleDelete = async (id) => {
    const res = await fetch(apiUrl("/api/qualifications/" + id), { method: "DELETE", headers: authHeaders() });
    if (!res.ok) { setError("Delete failed"); return; }
    load();
  };

  return (
    <main className="records-page">
      <h2>Education</h2>
      {error && <p className="form-error">{error}</p>}

      {!signedIn && <p>Please sign in to view education records.</p>}

      {isAdmin() && (
        <form className="record-form" onSubmit={handleSubmit}>
          <h3>{editingId ? "Edit record" : "Add a record"}</h3>
          <label>Title <input name="title" value={form.title} onChange={handleChange} required /></label>
          <label>First name <input name="firstname" value={form.firstname} onChange={handleChange} required /></label>
          <label>Last name <input name="lastname" value={form.lastname} onChange={handleChange} required /></label>
          <label>Email <input name="email" type="email" value={form.email} onChange={handleChange} required /></label>
          <label>Completion date <input name="completion" type="date" value={form.completion} onChange={handleChange} /></label>
          <label>Description <textarea name="description" value={form.description} onChange={handleChange} /></label>
          <button type="submit">{editingId ? "Save changes" : "Add"}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
        </form>
      )}

      <div className="record-list">
        {items.map((item) => (
          <div className="record-card" key={item._id}>
            <h3>{item.title}</h3>
            <p>{item.firstname} {item.lastname} · {item.email}</p>
            <p>{item.completion ? new Date(item.completion).toLocaleDateString() : ""}</p>
            <p>{item.description}</p>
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

export default Education;