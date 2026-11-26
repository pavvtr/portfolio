"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import Button from "./Button";

const initial = { name: "", email: "", message: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name (min 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.message.trim().length < 10) errors.message = "Message should be at least 10 characters.";
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // No backend yet. To receive real messages, POST `values` to a service
    // like Formspree / Web3Forms here instead of just showing a success state.
    setSent(true);
    setValues(initial);
  }

  if (sent) {
    return (
      <div className="card form-success" role="status">
        <CheckCircle2 size={32} />
        <h3>Message sent!</h3>
        <p className="muted">Thanks for reaching out. I'll get back to you soon.</p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" value={values.name} onChange={handleChange}
          aria-invalid={!!errors.name} placeholder="Your name" />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={values.email} onChange={handleChange}
          aria-invalid={!!errors.email} placeholder="you@example.com" />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} value={values.message} onChange={handleChange}
          aria-invalid={!!errors.message} placeholder="How can I help?" />
        {errors.message && <span className="error">{errors.message}</span>}
      </div>

      <Button type="submit">
        <Send size={16} /> Send message
      </Button>
    </form>
  );
}
