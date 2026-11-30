"use client";

import { useId, useState } from "react";
import { ArrowRight } from "./icons";

export function ContactForm() {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="w-full max-w-[600px]"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        event.currentTarget.reset();
      }}
    >
      <div className="flex flex-col gap-8">
        <div>
          <label htmlFor={`${id}-name`} className="sr-only">
            Name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Name"
            onChange={() => setSubmitted(false)}
            className="w-full border-b border-black/30 bg-transparent pb-3 text-[14px] font-light placeholder:text-olive focus:border-black focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={`${id}-email`} className="sr-only">
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Email"
            onChange={() => setSubmitted(false)}
            className="w-full border-b border-black/30 bg-transparent pb-3 text-[14px] font-light placeholder:text-olive focus:border-black focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={`${id}-message`} className="sr-only">
            Message
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={4}
            required
            placeholder="Message"
            onChange={() => setSubmitted(false)}
            className="w-full resize-none border-b border-black/30 bg-transparent pb-3 text-[14px] font-light placeholder:text-olive focus:border-black focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        className="group mt-10 inline-flex items-center gap-3 text-[16px] leading-none"
      >
        <ArrowRight className="h-[15px] w-[15px] transition-transform duration-300 group-hover:translate-x-1" />
        <span>Submit</span>
      </button>

      <p
        role="status"
        aria-live="polite"
        className={`text-[12px] text-olive transition-opacity ${
          submitted ? "mt-4 opacity-100" : "h-0 opacity-0"
        }`}
      >
        {submitted ? "Thank you — we’ll be in touch shortly." : ""}
      </p>
    </form>
  );
}
