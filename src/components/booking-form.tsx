"use client";

import { useState } from "react";
import { courses } from "@/data/site";

const defaultState = {
  name: "",
  email: "",
  phone: "",
  course: courses[0]?.title ?? "",
};

export function BookingForm({ initialCourse }: { initialCourse: string }) {
  const baseState = {
    ...defaultState,
    course: initialCourse,
  };
  const [form, setForm] = useState({
    ...baseState,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const response = await fetch("/api/bookings", {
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
    setMessage("Booking received. A confirmation email is on its way.");
    setForm(baseState);
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <Field label="Name">
        <input
          className="input"
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          required
        />
      </Field>
      <Field label="Email">
        <input
          className="input"
          type="email"
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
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
      <Field label="Course selection">
        <select
          className="input"
          value={form.course}
          onChange={(event) => setForm((current) => ({ ...current, course: event.target.value }))}
          required
        >
          {courses.map((course) => (
            <option key={course.slug} value={course.title}>
              {course.title}
            </option>
          ))}
        </select>
      </Field>
      <button className="button-primary w-full cursor-pointer" disabled={status === "loading"} type="submit">
        {status === "loading" ? "Submitting..." : "Complete booking"}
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
