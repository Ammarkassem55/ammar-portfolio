const techStack = ["React", "Next.js", "TypeScript", "Tailwind CSS"];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-73px)] items-center overflow-hidden px-6 py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-cyan-400/10 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="max-w-2xl">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            <span className="text-sm font-medium text-cyan-400">
              Open to opportunities
            </span>
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Hello, I&apos;m
          </p>

          <h1 className="mt-5 text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Ammar
            <br />
            <span className="text-cyan-400">Qassem.</span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-slate-200 sm:text-2xl">
            Junior Frontend Developer
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            I build modern, responsive and user-friendly web applications using
            React, Next.js and TypeScript. Passionate about clean code, creative
            interfaces and continuous learning.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-400"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-cyan-400 px-7 py-3.5 font-semibold text-navy-950 transition-all hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            >
              View My Work
              <span aria-hidden="true" className="ml-2">
                ↗
              </span>
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              Get In Touch
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-4 rounded-3xl bg-cyan-400/5 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-navy-900 shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
              </div>

              <span className="text-xs text-slate-500">developer.tsx</span>

              <span className="text-xs text-cyan-400">TSX</span>
            </div>

           
            <div className="overflow-x-auto p-6 font-mono text-sm leading-8 sm:p-8">
              <div className="text-slate-500">
                01
                <span className="ml-6 text-purple-400">const</span>
                <span className="text-cyan-300"> developer</span>
                <span className="text-white"> = {"{"}</span>
              </div>

              <div className="text-slate-500">
                02
                <span className="ml-6 text-sky-300">name:</span>
                <span className="text-emerald-300"> &quot;Ammar Qassem&quot;,</span>
              </div>

              <div className="text-slate-500">
                03
                <span className="ml-6 text-sky-300">role:</span>
                <span className="text-emerald-300"> &quot;Frontend Developer&quot;,</span>
              </div>

              <div className="text-slate-500">
                04
                <span className="ml-6 text-sky-300">skills:</span>
                <span className="text-white"> [</span>
              </div>

              <div className="text-slate-500">
                05
                <span className="ml-12 text-emerald-300">&quot;React&quot;,</span>
              </div>

              <div className="text-slate-500">
                06
                <span className="ml-12 text-emerald-300">&quot;Next.js&quot;,</span>
              </div>

              <div className="text-slate-500">
                07
                <span className="ml-12 text-emerald-300">&quot;TypeScript&quot;</span>
              </div>

              <div className="text-slate-500">
                08
                <span className="ml-6 text-white">],</span>
              </div>

              <div className="text-slate-500">
                09
                <span className="ml-6 text-sky-300">passion:</span>
                <span className="text-emerald-300">
                  {" "}
                  &quot;Building great things&quot;
                </span>
              </div>

              <div className="text-slate-500">
                10
                <span className="ml-6 text-white">{"};"}</span>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <span className="text-purple-400">console</span>
                <span className="text-white">.</span>
                <span className="text-sky-300">log</span>
                <span className="text-white">(</span>
                <span className="text-emerald-300">
                  &quot;Let&apos;s build something amazing!&quot;
                </span>
                <span className="text-white">);</span>
              </div>

              <div className=" flex items-center gap-2 text-xs text-cyan-400">
                <span className="h-2 w-2 mt-15 animate-pulse rounded-full bg-cyan-400" />
                Ready to create...
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-5 rounded-xl border border-white/10 bg-navy-800 px-5 py-3 shadow-xl sm:-left-8">
            <p className="text-xs text-slate-400">Currently working with</p>
            <p className="mt-1 font-semibold text-white">
              React <span className="text-cyan-400">+</span> Next.js
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
