"use client";

import { useState } from "react";

export type InquiryKind = "contact" | "booking" | "conference" | "newsletter" | "order";
type Status = "idle" | "sending" | "success" | "error";

export function useInquiry(kind: InquiryKind) {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(data: Record<string, unknown>) {
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...data }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      return true;
    } catch {
      setStatus("error");
      return false;
    }
  }

  return { status, submit, reset: () => setStatus("idle") };
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
