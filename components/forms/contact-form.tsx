"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/data/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const name = String(data.get("name") ?? "").trim();
        const email = String(data.get("email") ?? "").trim();
        const message = String(data.get("message") ?? "").trim();
        const subject = encodeURIComponent(`Holiday Handouts inquiry from ${name}`);
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\n${message}`,
        );
        window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" autoComplete="name" required placeholder="Your name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">How can we collaborate?</Label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your organization, timing, and how you’d like to help."
          className="w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-3 text-sm text-emerald-950 shadow-inner shadow-emerald-950/5 outline-none transition-colors placeholder:text-emerald-950/45 focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-500/25"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" className="rounded-2xl px-8">
          Open email draft
        </Button>
        {sent ? (
          <p className="text-sm text-emerald-800">
            If your mail client didn’t open, email us directly at{" "}
            <a className="font-semibold underline" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            .
          </p>
        ) : (
          <p className="text-xs text-emerald-950/60">
            This button prepares an email locally—no messages are stored on this site.
          </p>
        )}
      </div>
    </form>
  );
}
