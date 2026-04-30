"use client";

import { useState } from "react";

const initialState = {
  name: "",
  email: "",
  company: "",
  phone: "",
  teamSize: "",
  goals: "",
};

export function CompanyForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const response = await fetch("/api/company-leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const result = (await response.json()) as { error?: string };

    if (!response.ok) {
      setStatus("error");
      setMessage(result.error ?? "Something went wrong.");
      return;
    }

    setStatus("success");
    setMessage("Inquiry received. We will reach out soon.");
    setForm(initialState);
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Name">
          <input
            className="input"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            required
          />
        </Field>
        <Field label="Work email">
          <input
            className="input"
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            required
          />
        </Field>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Company">
          <input
            className="input"
            value={form.company}
            onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))}
            required
          />
        </Field>
        <Field label="Phone">
          <input
            className="input"
            value={form.phone}
            onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
            required
          />
        </Field>
      </div>
      <Field label="Team size">
        <input
          className="input"
          value={form.teamSize}
          onChange={(event) => setForm((current) => ({ ...current, teamSize: event.target.value }))}
          placeholder="e.g. 25 people"
          required
        />
      </Field>
      <Field label="Goals">
        <textarea
          className="input min-h-36"
          value={form.goals}
          onChange={(event) => setForm((current) => ({ ...current, goals: event.target.value }))}
          placeholder="What should the workshop help your team achieve?"
          required
        />
      </Field>
      <button className="button-primary w-full cursor-pointer" disabled={status === "loading"} type="submit">
        {status === "loading" ? "Submitting..." : "Send workshop inquiry"}
      </button>
      {message ? (
        <p
          className={
            status === "success"
              ? "rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
              : "rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700"
          }
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-neutral-700">{label}</span>
      {children}
    </label>
  );
}
