import Link from "next/link";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Ammarkassem55",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ammar-qassem-b39067220/",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-950 px-6 py-16 sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-cyan-400/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <span className="mb-5 block text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Have a project in mind?
          </span>

          <h2 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s build something
            <span className="block text-cyan-400">meaningful together.</span>
          </h2>

          <p className="mb-8 max-w-xl text-base leading-8 text-slate-400">
            I&apos;m always open to new opportunities, collaborations, and
            interesting projects. Feel free to reach out!
          </p>

          <Link
            href="#contact"
            className="inline-flex items-center gap-3 rounded-lg bg-cyan-400 px-7 py-3.5 text-sm font-semibold text-navy-950 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20"
          >
            Get in touch
            <span>↗</span>
          </Link>
        </div>

        <div className="mb-8 h-px w-full bg-white/10" />

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="#home" className="text-2xl font-bold text-white">
              Ammar<span className="text-cyan-400">Qassem.</span>
            </Link>

            <p className="mt-2 text-sm text-slate-500">
              Frontend Developer · React.js
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-slate-400 transition-colors hover:text-cyan-400"
              >
                {social.name} ↗
              </a>
            ))}

            <a
              href="mailto:amarkassem2002@gmail.com"
              className="text-sm font-medium text-slate-400 transition-colors hover:text-cyan-400"
            >
              Email ↗
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-center text-xs text-slate-500 sm:text-left">
            © 2026 Ammar Qassem. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
