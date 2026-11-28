import type { SkillGroup } from "@/types/skill";

const skillGroups: SkillGroup[] = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive and interactive web applications.",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "TypeScript" ,"Next.js"],
  },
  {
    number: "02",
    title: "Styling & UI",
    description: "Creating modern and user-friendly interfaces.",
    skills: [
      "Tailwind CSS",
      "Sass / SCSS",
      "Responsive Design",
      "CSS Flexbox",
      "CSS Grid",
    ],
  },
  {
    number: "03",
    title: "State & Data Management",
    description: "Managing application data and API interactions.",
    skills: [
      "React Context API",
      "RESTful APIs",
      "Axios",
      "Data Fetching",
      "Error Handling",
    ],
  },
  {
    number: "04",
    title: "Tools & Development",
    description: "Tools and libraries used in my development workflow.",
    skills: ["Git & GitHub", "Vite", "npm", "Formik", "Yup", "React Router"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            My Expertise
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Technical <span className="text-cyan-400">Skills.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400">
            Technologies and tools I use to build modern, responsive and
            user-friendly web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.number}
              className="group rounded-2xl border border-white/10 bg-navy-900/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-navy-800/70"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-sm text-cyan-400">
                    {group.number}
                  </span>

                  <h3 className="mt-3 text-xl font-semibold text-white transition-colors group-hover:text-cyan-400">
                    {group.title}
                  </h3>
                </div>

                <span className="text-2xl text-cyan-400/40 transition-colors group-hover:text-cyan-400">
                  {"</>"}
                </span>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                {group.description}
              </p>

              {/* Skills List */}
              <div className="mt-7 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-slate-300 transition-all duration-200 hover:border-cyan-400/40 hover:bg-cyan-400/5 hover:text-cyan-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-10 flex items-center gap-3 rounded-xl border border-cyan-400/10 bg-cyan-400/5 px-5 py-4">
          <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400" />

          <p className="text-sm leading-6 text-slate-400">
            Always learning, improving and exploring new technologies to become
            a better developer.
          </p>
        </div>
      </div>
    </section>
  );
}
