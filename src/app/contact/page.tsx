"use client";

import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RippleButton } from "@/components/ui/RippleButton";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Get in Touch" title="Contact Us" />

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <Mail className="mt-1 text-brand-blue" size={20} />
            <div>
              <p className="text-sm font-semibold text-brand-black">Email</p>
              <p className="text-sm text-neutral-500">support@urbansteps.com</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Phone className="mt-1 text-brand-blue" size={20} />
            <div>
              <p className="text-sm font-semibold text-brand-black">Phone</p>
              <p className="text-sm text-neutral-500">+91 98765 43210</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <MapPin className="mt-1 text-brand-blue" size={20} />
            <div>
              <p className="text-sm font-semibold text-brand-black">Studio</p>
              <p className="text-sm text-neutral-500">Bengaluru, India</p>
            </div>
          </div>
        </div>

        {submitted ? (
          <p className="rounded-2xl bg-brand-gray p-6 text-sm text-neutral-600">
            Thanks for reaching out — our team will get back to you shortly.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              required
              placeholder="Your name"
              className="rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-brand-blue"
            />
            <input
              type="email"
              required
              placeholder="Your email"
              className="rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-brand-blue"
            />
            <textarea
              required
              rows={5}
              placeholder="Your message"
              className="rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-brand-blue"
            />
            <RippleButton type="submit" variant="primary" className="self-start">
              Send Message
            </RippleButton>
          </form>
        )}
      </div>
    </div>
  );
}
