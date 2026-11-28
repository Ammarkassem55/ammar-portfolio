"use client";

import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

const contactInfo = [
  {
    label: "Email",
    value: "amarkasem2002@gmail.com",
    href: "mailto:amarkasem2002@gmail.com",
  },
  {
    label: "Phone",
    value: "+20 100 182 4078",
    href: "tel:+201001824078",
  },
  {
    label: "GitHub",
    value: "github.com/Ammarkassem55",
    href: "https://github.com/Ammarkassem55",
  },
];

export default function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "sending") return;

    const form = event.currentTarget;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });

      form.reset();
      setStatus("success");
    } catch (error) {
      console.error("Email sending failed:", error);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-cyan-400/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 max-w-2xl">
          <span className="mb-4 block text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Get In Touch
          </span>

          <h2 className="mb-5 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Let&apos;s Work <span className="text-cyan-400">Together</span>
          </h2>

          <p className="text-base leading-8 text-slate-400">
            Have a project in mind or an opportunity to discuss? Feel free to
            reach out. I&apos;d love to hear from you.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Contact Information */}
          <div>
            <h3 className="mb-3 text-2xl font-semibold text-white">
              Let&apos;s talk
            </h3>

            <p className="mb-8 max-w-md leading-7 text-slate-400">
              I&apos;m always open to discussing new projects, creative ideas,
              and opportunities to be part of your team.
            </p>

            <div className="space-y-4">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "GitHub" ? "_blank" : undefined}
                  rel={
                    item.label === "GitHub" ? "noopener noreferrer" : undefined
                  }
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-navy-900/60 p-5 transition-all duration-300 hover:border-cyan-400/40 hover:bg-navy-800"
                >
                  <div>
                    <p className="mb-1 text-sm text-slate-500">{item.label}</p>

                    <p className="text-sm font-medium text-slate-200 transition-colors group-hover:text-cyan-400 sm:text-base">
                      {item.value}
                    </p>
                  </div>

                  <span className="text-xl text-cyan-400 transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-navy-900/70 p-6 sm:p-8"
          >
            <h3 className="mb-7 text-2xl font-semibold text-white">
              Send Me a Message
            </h3>

            {/* Name */}
            <div className="mb-5">
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Your Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                required
                disabled={status === "sending"}
                className="w-full rounded-lg border border-white/10 bg-navy-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-cyan-400 disabled:opacity-60"
              />
            </div>

            {/* Email */}
            <div className="mb-5">
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Your Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                disabled={status === "sending"}
                className="w-full rounded-lg border border-white/10 bg-navy-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-cyan-400 disabled:opacity-60"
              />
            </div>

            {/* Subject */}
            <div className="mb-5">
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What is this about?"
                required
                disabled={status === "sending"}
                className="w-full rounded-lg border border-white/10 bg-navy-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-cyan-400 disabled:opacity-60"
              />
            </div>

            {/* Message */}
            <div className="mb-7">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                required
                disabled={status === "sending"}
                className="w-full resize-none rounded-lg border border-white/10 bg-navy-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-cyan-400 disabled:opacity-60"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === "sending"}
              aria-busy={status === "sending"}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-navy-950 transition-all duration-300 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/10 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy-950/30 border-t-navy-950" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <span>↗</span>
                </>
              )}
            </button>

            {/* Submission Feedback */}
            <div role="status" aria-live="polite" className="mt-4 text-sm">
              {status === "success" && (
                <p className="text-emerald-400">
                  Your message has been sent successfully!
                </p>
              )}

              {status === "error" && (
                <p className="text-red-400">
                  Something went wrong. Please try again later.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
