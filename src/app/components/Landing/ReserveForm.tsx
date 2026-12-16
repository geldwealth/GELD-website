"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./Landing.module.css";

export default function ReserveForm({ topic, ctaLabel }: { topic: string; ctaLabel: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, interestedTopic: topic }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(data?.error || "Failed to send. Please try again.");
        return;
      }
      const onLp = window.location.hostname.startsWith("lp.");
      router.push(`${onLp ? "/thank-you" : "/lp/thank-you"}?topic=${encodeURIComponent(topic)}`);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <label className={styles.field}>
        <span>Full name</span>
        <input name="name" type="text" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label className={styles.field}>
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label className={styles.field}>
        <span>Mobile number</span>
        <input name="phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="10 digit mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
      </label>
      {error && <p className={styles.formError} role="alert">{error}</p>}
      <button type="submit" className={styles.btnDark} disabled={busy}>
        {busy ? "Sending…" : ctaLabel}
      </button>
      <p className={styles.formNote}>By registering you agree to receive session updates from GELD Wealth.</p>
    </form>
  );
}
