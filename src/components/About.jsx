
import { motion } from "motion/react";
import {
  Code2,
  Database,
  Lightbulb,
  GraduationCap,
  ArrowUpRight,
  Sparkles,
  Cpu,
} from "lucide-react";

function About() {
  const highlights = [
    {
      number: "01",
      icon: Code2,
      title: "Development",
      description:
        "Building modern web applications with clean code and thoughtful interfaces.",
      glow: "rgba(0, 217, 255, 0.16)",
    },
    {
      number: "02",
      icon: Database,
      title: "Backend & Database",
      description:
        "Exploring APIs, server-side architecture and database systems.",
      glow: "rgba(52, 120, 255, 0.16)",
    },
    {
      number: "03",
      icon: Lightbulb,
      title: "Problem Solving",
      description:
        "Turning technical challenges into practical and meaningful solutions.",
      glow: "rgba(168, 85, 247, 0.15)",
    },
    {
      number: "04",
      icon: GraduationCap,
      title: "Continuous Learning",
      description:
        "Experimenting with technologies and growing through real projects.",
      glow: "rgba(0, 217, 255, 0.14)",
    },
  ];

  const technologies = [
    "Java",
    "Spring Boot",
    "Python",
    "FastAPI",
    "React",
    "MySQL",
  ];

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-8 md:py-32"
    >
      {/* Cinematic ambient lighting */}
      <div className="pointer-events-none absolute -left-48 top-40 -z-10 h-[450px] w-[450px] rounded-full bg-blue-500/[0.08] blur-[150px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-[400px] w-[400px] rounded-full bg-cyan-400/[0.07] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Editorial heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-400 shadow-[0_0_12px_#00d9ff]" />

            <span className="font-mono text-xs tracking-[0.25em] text-cyan-300">
              GET TO KNOW ME
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
              Beyond the{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Code.
              </span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-slate-400 md:text-base">
              A curious mind, a passion for technology and
              a continuous journey of learning and building.
            </p>
          </div>
        </motion.div>

        {/* Main content */}
        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="min-w-0"
          >
            {/* Identity panel */}
            <div className="relative mb-9 overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#102039]/80 to-[#080f1d]/90 p-5 shadow-[0_15px_50px_rgba(0,0,0,0.2)] sm:p-7">

              <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-cyan-400/[0.09] blur-[70px]" />

              <div className="relative flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3">
                    <Cpu size={23} className="text-cyan-300" />
                  </div>

                  <div>
                    <p className="text-xs tracking-widest text-slate-500">
                      DEVELOPER PROFILE
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                      Sangram Kumar Mohapatra
                    </h3>
                  </div>
                </div>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 font-mono text-[10px] tracking-wider text-cyan-300">
                  BCA STUDENT
                </span>
              </div>
            </div>

            <div className="mb-8">
              <p className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-cyan-400">
                <Sparkles size={14} />
                MY STORY
              </p>

              <h3 className="max-w-xl text-3xl font-bold leading-tight text-white sm:text-4xl">
                Driven by curiosity.
                <span className="block text-slate-400">
                  Inspired by technology.
                </span>
              </h3>
            </div>

            {/* Biography */}
            <div className="space-y-6 border-l border-cyan-400/25 pl-5 text-sm leading-8 text-slate-400 sm:pl-7 sm:text-base">
              <p>
                I'm <span className="font-semibold text-white">Sangram Kumar Mohapatra</span>,
                a BCA student passionate about software development
                and exploring how technology can solve real-world problems.
              </p>

              <p>
                My learning journey includes Java, Spring Boot,
                Python, FastAPI, React and database technologies
                such as MySQL.
              </p>

              <p>
                I enjoy building projects, understanding how
                systems work behind the scenes, and continuously
                improving my development skills.
              </p>
            </div>

            {/* Technology collection */}
            <div className="mt-11">
              <div className="mb-5 flex items-center justify-between gap-3">
                <p className="font-mono text-[10px] tracking-[0.2em] text-slate-500 sm:text-xs">
                  CURRENTLY EXPLORING
                </p>

                <span className="h-px flex-1 bg-white/[0.07]" />
              </div>

              <div className="flex flex-wrap gap-2.5">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-white/[0.09] bg-white/[0.035] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all duration-300 hover:border-cyan-300/40 hover:bg-cyan-400/[0.08] hover:text-cyan-200 hover:shadow-[0_0_18px_rgba(0,217,255,0.07)] sm:text-sm"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* Closing detail */}
            <div className="mt-10 flex items-center gap-3 text-xs tracking-wide text-slate-500 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#00d9ff]" />
              Always learning. Always building.
              <ArrowUpRight size={16} className="text-cyan-400" />
            </div>
          </motion.div>

          {/* Highlight architecture */}
          <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

            <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-blue-500/[0.07] blur-[100px]" />

            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: (index % 2) * 0.12,
                  }}
                  whileHover={{ y: -5 }}
                  style={{ "--about-glow": item.glow }}
                  className="group relative min-w-0"
                >
                  {/* Glowing outer edge */}
                  <div className="absolute -inset-px rounded-[20px] bg-gradient-to-br from-cyan-400/25 via-blue-500/10 to-violet-500/20 opacity-50 blur-[1px] transition duration-500 group-hover:opacity-100 group-hover:blur-[3px]" />

                  {/* Panel */}
                  <div className="relative flex min-h-[220px] h-full flex-col overflow-hidden rounded-[19px] border border-white/[0.09] bg-[#0b1526]/95 p-5 shadow-[0_15px_45px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-all duration-500 group-hover:border-cyan-300/35 group-hover:shadow-[0_15px_45px_var(--about-glow)] sm:p-6">

                    {/* Ambient glow */}
                    <div
                      className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-[60px] transition-opacity duration-500 group-hover:opacity-90"
                      style={{ background: item.glow }}
                    />

                    <div className="relative flex items-center justify-between">
                      <div className="rounded-xl border border-cyan-300/20 bg-cyan-400/[0.08] p-3 text-cyan-300 transition-all duration-300 group-hover:scale-105 group-hover:border-cyan-300/50 group-hover:shadow-[0_0_22px_rgba(0,217,255,0.13)]">
                        <Icon size={22} strokeWidth={1.7} />
                      </div>

                      <span className="font-mono text-xs tracking-widest text-slate-600">
                        {item.number}
                      </span>
                    </div>

                    <div className="relative mt-auto pt-9">
                      <h4 className="mb-3 text-lg font-semibold text-white">
                        {item.title}
                      </h4>

                      <p className="text-sm leading-7 text-slate-400">
                        {item.description}
                      </p>
                    </div>

                    <div className="absolute bottom-0 left-5 right-5 h-px origin-left scale-x-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-transform duration-500 group-hover:scale-x-100" />

                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Section ending */}
        <div className="mt-20 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

          <span className="font-mono text-[9px] tracking-[0.2em] text-slate-600 sm:text-[10px]">
            THE MIND BEHIND THE CODE
          </span>

          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
        </div>

      </div>
    </section>
  );
}

export default About;
