"use client";

import { useId, useState } from "react";
import { ArrowRight } from "./icons";

export function NewsletterForm({ className = "" }: { className?: string }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault();
        if (!email.trim()) return;
        setSubmitted(true);
        setEmail("");
      }}
    >
      <label
        htmlFor={id}
        className="block text-[16px] leading-[1.3] text-white"
      >
        Subscribe to Our Newsletter
      </label>
      <div className="mt-4 flex items-center gap-4 border-b border-white/35 pb-[7px]">
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setSubmitted(false);
          }}
          className="min-w-0 flex-1 bg-transparent text-[13px] font-light text-white placeholder:text-white/60 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Submit newsletter subscription"
          className="flex shrink-0 items-center gap-2 text-[13px] text-white/85 transition-colors hover:text-white"
        >
          <ArrowRight className="h-3.5 w-3.5" />
          <span>Submit</span>
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={`text-[12px] text-white/70 transition-opacity ${
          submitted ? "mt-2 opacity-100" : "h-0 opacity-0"
        }`}
      >
        {submitted ? "Thank you — you&rsquo;re on the list." : ""}
      </p>
    </form>
  );
}
