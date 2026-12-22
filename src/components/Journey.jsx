
import { motion } from "motion/react";
import {
  GraduationCap,
  BriefcaseBusiness,
  Award,
  Code2,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

function Journey() {
  const experiences = [
    {
      number: "01",
      icon: GraduationCap,
      type: "EDUCATION",
      title: "Bachelor of Computer Applications",
      organization: "Nalanda Institute of Technology",
      description:
        "Studying computer applications, programming, databases, operating systems and software development.",
      status: "Academic Journey",
      accent: "rgba(0, 217, 255, 0.17)",
    },
    {
      number: "02",
      icon: BriefcaseBusiness,
      type: "INTERNSHIP",
      title: "Software Development Internship",
      organization: "Sruti Intellect",
      description:
        "Gaining practical exposure to software development concepts and application building.",
      status: "Practical Experience",
      accent: "rgba(52, 120, 255, 0.17)",
    },
    {
      number: "03",
      icon: Award,
      type: "VIRTUAL EXPERIENCE",
      title: "Software Engineering Program",
      organization: "HPE Forage",
      description:
        "Completed practical software engineering tasks involving API development and testing.",
      status: "Completed",
      accent: "rgba(168, 85, 247, 0.16)",
    },
    {
      number: "04",
      icon: Code2,
      type: "TECHNICAL LEARNING",
      title: "AI, Machine Learning & Cybersecurity",
      organization: "Independent Learning",
      description:
        "Exploring artificial intelligence, machine learning, networking and cybersecurity fundamentals.",
      status: "Continuous Learning",
      accent: "rgba(0, 217, 255, 0.15)",
    },
  ];

  return (
    <section
      id="journey"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-8 md:py-32"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -left-40 top-40 -z-10 h-96 w-96 rounded-full bg-blue-500/[0.08] blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 -z-10 h-96 w-96 rounded-full bg-cyan-400/[0.07] blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-400 shadow-[0_0_12px_#00d9ff]" />

            <span className="font-mono text-xs tracking-[0.25em] text-cyan-300">
              THE PATH SO FAR
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Journey.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            Every experience adds something new — knowledge,
            practical skills and a deeper understanding of technology.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Timeline connection line */}
          <div className="absolute bottom-10 left-[19px] top-8 w-px bg-gradient-to-b from-cyan-400/80 via-blue-500/50 to-violet-500/10 shadow-[0_0_12px_rgba(0,217,255,0.2)] sm:left-[27px] lg:left-1/2 lg:-translate-x-1/2" />

          <div className="space-y-9 md:space-y-12">

            {experiences.map((item, index) => {
              const Icon = item.icon;
              const isRight = index % 2 === 0;

              return (
                <motion.div
                  key={item.number}
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? 30 : -30,
                  }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.1,
                  }}
                  className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-4 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-6 lg:grid-cols-[1fr_72px_1fr] lg:gap-0"
                >

                  {/* Timeline marker */}
                  <div className="relative z-10 flex justify-center lg:col-start-2 lg:row-start-1">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/40 bg-[#0b1930] shadow-[0_0_22px_rgba(0,217,255,0.12)] sm:h-12 sm:w-12">
                      <Icon
                        size={21}
                        strokeWidth={1.7}
                        className="text-cyan-300"
                      />
                    </div>
                  </div>

                  {/* Timeline card */}
                  <div
                    className={`group relative min-w-0 ${
                      isRight
                        ? "lg:col-start-3"
                        : "lg:col-start-1 lg:row-start-1"
                    }`}
                  >
                    {/* Glowing edge */}
                    <div className="absolute -inset-px rounded-[21px] bg-gradient-to-br from-cyan-400/25 via-blue-500/10 to-violet-500/20 opacity-50 blur-[1px] transition duration-500 group-hover:opacity-100 group-hover:blur-[3px]" />

                    <div className="relative h-full overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#0b1526]/95 p-5 shadow-[0_15px_45px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-1 group-hover:border-cyan-300/35 sm:p-7">

                      {/* Card ambient light */}
                      <div
                        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-[60px] transition-opacity duration-500 group-hover:opacity-90"
                        style={{ background: item.accent }}
                      />

                      <div className="relative">

                        {/* Card header */}
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                          <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-400">
                            {item.type}
                          </span>

                          <span className="font-mono text-sm text-slate-600">
                            {item.number}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="mb-3 text-xl font-bold leading-snug text-white transition-colors group-hover:text-cyan-100 sm:text-2xl">
                          {item.title}
                        </h3>

                        <p className="mb-5 text-sm font-medium text-cyan-300/80">
                          {item.organization}
                        </p>

                        <p className="text-sm leading-7 text-slate-400">
                          {item.description}
                        </p>

                        {/* Status */}
                        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_9px_#00d9ff]" />

                            <span className="text-xs text-slate-400">
                              {item.status}
                            </span>
                          </div>

                          <ArrowUpRight
                            size={17}
                            className="text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300"
                          />
                        </div>

                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}

          </div>
        </div>

        {/* Journey ending */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 flex flex-col items-center text-center"
        >
          <div className="mb-4 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] p-3">
            <Sparkles size={21} className="text-cyan-300" />
          </div>

          <h3 className="text-lg font-semibold text-white sm:text-xl">
            The journey continues.
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Learning, creating and moving forward.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Journey;
