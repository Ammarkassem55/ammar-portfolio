const highlights = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive and interactive user interfaces with modern frontend technologies.",
  },
  {
    number: "02",
    title: "Clean Code",
    description:
      "Writing organized, reusable and maintainable code with attention to detail.",
  },
  {
    number: "03",
    title: "Continuous Learning",
    description:
      "Always exploring new technologies and improving my skills through practical projects.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Get to know me
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            About <span className="text-cyan-400">Me.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400">
            A little introduction about who I am, what I do, and what drives me
            as a developer.
          </p>
        </div>

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="text-2xl font-semibold leading-relaxed text-white sm:text-3xl">
              Turning ideas into
              <span className="text-cyan-400"> digital experiences.</span>
            </h3>

            <div className="mt-7 space-y-5 text-base leading-8 text-slate-400">
              <p>
                I&apos;m Ammar Qassem, a Junior Frontend Developer passionate
                about creating modern and user-friendly web applications.
              </p>

              <p>
                My journey started with HTML, CSS and JavaScript, then I moved
                into React and explored modern tools like Next.js, TypeScript
                and Tailwind CSS.
              </p>

              <p>
                I enjoy turning ideas into clean and interactive interfaces,
                building reusable components, and working with APIs to create
                functional user experiences.
              </p>

              <p>
                I&apos;m continuously learning and improving my skills through
                hands-on projects, with the goal of growing as a professional
                Frontend Developer.
              </p>
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-400 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              Let&apos;s work together
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="grid gap-4">
            {highlights.map((item) => (
              <div
                key={item.number}
                className="group rounded-2xl border border-white/10 bg-navy-900/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-navy-800/70"
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono text-sm text-cyan-400">
                    {item.number}
                  </span>

                  <div>
                    <h4 className="text-lg font-semibold text-white transition-colors group-hover:text-cyan-400">
                      {item.title}
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
