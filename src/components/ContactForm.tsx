"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/data/portfolio";

const ACCESS_KEY = "57ab7526-bd65-4e2a-9cf0-656060350015";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const sentRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    data.append("access_key", ACCESS_KEY);
    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      setStatus(json.success ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <p ref={sentRef} className="form-sent" role="status" tabIndex={-1}>
        Thanks, your message is on its way. I’ll reply by email.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input type="hidden" name="subject" value="Portfolio Contact Form Submission" />
      <input type="hidden" name="from_name" value="Portfolio Website" />

      <div className="field">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" autoComplete="email" spellCheck={false} required />
      </div>
      <div className="field">
        <label htmlFor="company">Company (optional)</label>
        <input type="text" id="company" name="company" autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required />
      </div>

      <button type="submit" className="button" aria-disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      <div role="alert">
        {status === "failed" && (
          <p className="form-failed">
            Your message didn’t send. Please email me at{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
