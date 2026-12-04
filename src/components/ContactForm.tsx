"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

const services = [
  "Forestry mulching",
  "Brush / lot clearing",
  "Excavation",
  "Drainage / field tile",
  "Culvert or driveway",
  "Trail building",
  "Other",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const phone = String(data.get("phone") || "");
    const email = String(data.get("email") || "");
    const location = String(data.get("location") || "");
    const service = String(data.get("service") || "");
    const message = String(data.get("message") || "");

    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Location: ${location}`,
      `Service: ${service}`,
      "",
      message,
    ].join("\n");

    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      `Estimate request from ${name}`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="rounded-sm border border-moss/20 bg-white p-6 sm:p-8">
        <h2 className="font-display text-3xl tracking-wide text-pine">
          Your email app should be open
        </h2>
        <p className="mt-3 text-muted">
          If nothing opened, call us at{" "}
          <a className="font-semibold text-pine underline" href={site.phoneHref}>
            {site.phone}
          </a>{" "}
          or write {site.email}.
        </p>
      </div>
    );
  }

  const field =
    "mt-2 w-full rounded-sm border border-pine/15 bg-cream px-4 py-3 text-base text-ink outline-none ring-gold focus:ring-2";

  return (
    <form onSubmit={onSubmit} className="rounded-sm border border-pine/10 bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-pine">
          Name
          <input className={field} name="name" autoComplete="name" required />
        </label>
        <label className="block text-sm font-semibold text-pine">
          Phone
          <input
            className={field}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
          />
        </label>
        <label className="block text-sm font-semibold text-pine">
          Email
          <input
            className={field}
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </label>
        <label className="block text-sm font-semibold text-pine">
          Job location / nearest town
          <input className={field} name="location" required />
        </label>
        <label className="block text-sm font-semibold text-pine sm:col-span-2">
          Service needed
          <select className={field} name="service" defaultValue="" required>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold text-pine sm:col-span-2">
          Tell us about the property
          <textarea
            className={`${field} min-h-32`}
            name="message"
            placeholder="Acres, brush vs timber, wet ground, fence rows, tile issues..."
            required
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-sm bg-gold px-6 text-sm font-semibold text-pine sm:w-auto"
      >
        Send estimate request
      </button>
    </form>
  );
}
