
import { motion } from "motion/react";
import {
  Code2,
  Globe,
  Server,
  Database,
  Wrench,
  Terminal,
  Cpu,
  ArrowUpRight,
} from "lucide-react";

function Skills() {
  const categories = [
    {
      title: "Programming Languages",
      subtitle: "CORE LANGUAGES",
      icon: Code2,
      number: "01",
      skills: ["Java", "Python", "C", "JavaScript"],
      description: "Building logic, solving problems and developing application foundations.",
      size: "lg:col-span-2",
      glow: "rgba(0, 217, 255, 0.18)",
    },
    {
      title: "Frontend Development",
      subtitle: "USER INTERFACE",
      icon: Globe,
      number: "02",
      skills: ["HTML", "CSS", "React", "Tailwind CSS"],
      description: "Creating responsive and interactive web experiences.",
      size: "",
      glow: "rgba(52, 120, 255, 0.18)",
    },
    {
      title: "Backend Development",
      subtitle: "SERVER SIDE",
      icon: Server,
      number: "03",
      skills: ["Spring Boot", "FastAPI", "REST APIs", "SQLAlchemy"],
      description: "Exploring APIs, backend architecture and application logic.",
      size: "",
      glow: "rgba(168, 85, 247, 0.17)",
    },
    {
      title: "Databases",
      subtitle: "DATA MANAGEMENT",
      icon: Database,
      number: "04",
      skills: ["MySQL", "MySQL Workbench", "Database Design"],
      description: "Working with structured data and database systems.",
      size: "",
      glow: "rgba(0, 217, 255, 0.16)",
    },
    {
      title: "Development Tools",
      subtitle: "WORKFLOW & TOOLS",
      icon: Wrench,
      number: "05",
      skills: ["VS Code", "IntelliJ IDEA", "Git", "GitHub", "Postman"],
      description: "Tools that support coding, testing and development workflows.",
      size: "lg:col-span-2",
      glow: "rgba(52, 120, 255, 0.18)",
    },
    {
      title: "Systems & Exploration",
      subtitle: "SYSTEMS & SECURITY",
      icon: Terminal,
      number: "06",
      skills: ["Linux", "Kali Linux", "Networking", "Cybersecurity"],
      description: "Exploring operating systems, networks and security fundamentals.",
      size: "lg:col-span-3",
      glow: "rgba(0, 217, 255, 0.15)",
    },
  ];

  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-8 md:py-28"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -left-40 top-40 -z-10 h-96 w-96 rounded-full bg-blue-500/[0.09] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 -z-10 h-96 w-96 rounded-full bg-cyan-400/[0.08] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-9 bg-cyan-400" />
            <span className="font-mono text-xs tracking-[0.25em] text-cyan-400">
              TECHNICAL EXPERTISE
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Skills &{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Technologies.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            Technologies and tools I'm exploring to build meaningful
            projects, solve problems and grow as a developer.
          </p>
        </motion.div>

        {/* Technical identity bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-y border-white/[0.08] py-4">
          <div className="flex items-center gap-3">
            <Cpu size={17} className="text-cyan-400" />
            <span className="font-mono text-xs tracking-[0.16em] text-slate-300">
              SANGRAM / TECHNICAL STACK
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_10px_#00d9ff]" />
            <span className="font-mono text-[10px] tracking-wider text-cyan-300">
              ALWAYS EVOLVING
            </span>
          </div>
        </div>

        {/* Responsive skill architecture */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">

          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.1,
                }}
                style={{ "--card-glow": category.glow }}
                className={`group relative min-w-0 ${category.size}`}
              >
                {/* Outer luminous edge */}
                <div className="absolute -inset-px rounded-[22px] bg-gradient-to-br from-cyan-400/30 via-blue-500/10 to-violet-500/20 opacity-50 blur-[1px] transition duration-500 group-hover:opacity-100 group-hover:blur-[3px]" />

                {/* Card */}
                <div className="relative flex h-full min-h-[250px] flex-col overflow-hidden rounded-[21px] border border-white/[0.10] bg-[#091323]/95 p-5 shadow-[0_12px_45px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-1 group-hover:border-cyan-300/40 group-hover:shadow-[0_15px_55px_var(--card-glow)] sm:p-6 lg:min-h-[270px]">

                  {/* Internal ambient light */}
                  <div
                    className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-40 blur-[70px] transition-opacity duration-500 group-hover:opacity-90"
                    style={{ background: category.glow }}
                  />

                  {/* Decorative lines */}
                  <div className="pointer-events-none absolute right-5 top-5 flex gap-1 opacity-40">
                    <span className="h-1 w-5 rounded-full bg-cyan-400/60" />
                    <span className="h-1 w-2 rounded-full bg-blue-400/50" />
                  </div>

                  <div className="relative flex h-full flex-col">

                    {/* Icon and heading */}
                    <div className="mb-6 flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-4">

                        <div className="relative shrink-0">
                          <div className="absolute inset-0 rounded-xl bg-cyan-400/30 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

                          <div className="relative rounded-xl border border-cyan-300/20 bg-gradient-to-br from-cyan-400/15 to-blue-500/10 p-3.5 transition-all duration-500 group-hover:scale-105 group-hover:border-cyan-300/50">
                            <Icon
                              size={24}
                              strokeWidth={1.7}
                              className="text-cyan-300"
                            />
                          </div>
                        </div>

                        <div className="min-w-0">
                          <p className="mb-1 font-mono text-[9px] tracking-[0.2em] text-cyan-400/70">
                            {category.subtitle}
                          </p>

                          <h3 className="text-base font-semibold leading-snug text-white sm:text-lg">
                            {category.title}
                          </h3>
                        </div>
                      </div>

                      <span className="shrink-0 font-mono text-xs text-slate-600">
                        {category.number}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mb-6 max-w-md text-sm leading-6 text-slate-400">
                      {category.description}
                    </p>

                    {/* Skill tags */}
                    <div className="mt-auto flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-white/[0.09] bg-white/[0.035] px-3 py-2 text-xs font-medium text-slate-300 transition-all duration-300 hover:border-cyan-300/40 hover:bg-cyan-400/[0.09] hover:text-cyan-200 hover:shadow-[0_0_15px_rgba(0,217,255,0.08)] sm:text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Bottom detail */}
                    <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-4">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-slate-500">
                        MODULE_{category.number}
                      </span>

                      <ArrowUpRight
                        size={17}
                        className="text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300"
                      />
                    </div>

                  </div>
                </div>
              </motion.div>
            );
          })}

        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 flex items-center gap-3"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/40 to-transparent" />
          <p className="font-mono text-[10px] tracking-[0.16em] text-slate-500 sm:text-xs">
            ALWAYS LEARNING · ALWAYS BUILDING
          </p>
          <div className="h-px flex-1 bg-gradient-to-l from-cyan-400/40 to-transparent" />
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
