import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ emri: "", email: "", mesazhi: "" });
  const [sent, setSent] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => navigate("/"), 1000);
  };

  if (sent)
    return (
      <section className="container about">
        <h1>Faleminderit, {form.emri}!</h1>
        <p>Po kthehesh në Home…</p>
      </section>
    );

  return (
    <section className="container about">
      <h1>Na shkruani për çdo ankesë</h1>
      <form className="form" onSubmit={submit}>
        <input
          name="emri"
          value={form.emri}
          onChange={change}
          placeholder="Emri"
          required
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={change}
          placeholder="Email"
          required
        />
        <textarea
          name="mesazhi"
          value={form.mesazhi}
          onChange={change}
          placeholder="Mesazhi"
          rows="4"
          required
        />
        <button type="submit">Dërgo</button>
      </form>
    </section>
  );
}

export default Contact;
