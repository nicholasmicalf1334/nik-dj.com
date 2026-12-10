"use client";

import { useState } from "react";
import { site } from "../site";

const EVENT_TYPES = [
  "Club Night",
  "Private Event",
  "Brand Activation",
  "Residency",
  "Festival",
  "Corporate",
  "Other",
];

// No backend: the form builds a pre-filled email in the visitor's mail app.
export default function BookingForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Booking enquiry: ${f.get("type")} ${f.get("date") ? "on " + f.get("date") : ""}`.trim();
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Event type: ${f.get("type")}`,
      `Date: ${f.get("date") || "TBC"}`,
      `Venue & location: ${f.get("venue") || "TBC"}`,
      "",
      f.get("message"),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        <span>Your name</span>
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        <span>Event type</span>
        <select name="type" defaultValue="Club Night">
          {EVENT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Event date</span>
        <input name="date" type="date" />
      </label>
      <label className="full">
        <span>Venue &amp; location</span>
        <input name="venue" />
      </label>
      <label className="full">
        <span>Tell me about the night</span>
        <textarea name="message" rows={4} required />
      </label>
      <div className="full form-foot">
        <button className="btn" type="submit">Send enquiry</button>
        <p className="muted small">
          {sent
            ? "Your mail app should have opened. If not, email me directly."
            : "Reply within 48hrs."}{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </form>
  );
}
