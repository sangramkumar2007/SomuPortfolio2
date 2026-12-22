import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "motion/react";
import {
  Mail,
  ExternalLink,
  Code2,
  ArrowUpRight,
  Send,
  MessageCircle,
  Sparkles,
} from "lucide-react";

function Contact() {
  const formRef = useRef(null);
const [status, setStatus] = useState("");
const [isSending, setIsSending] = useState(false);

const handleSubmit = async (event) => {
  event.preventDefault();

  setIsSending(true);
  setStatus("");

  try {
    await emailjs.sendForm(
      "portfolio_gmail",
      "template_ib1vw5u",
      formRef.current,
      {
        publicKey: "K7b1xmslPejoPYecQ",
      }
    );

    setStatus("Message sent successfully! Thank you for contacting me.");
    formRef.current.reset();
  } catch (error) {
    console.error("EmailJS error:", error);
    setStatus("Message could not be sent. Please try again.");
  } finally {
    setIsSending(false);
  }
};
  const contacts = [
    {
      icon: Mail,
      label: "EMAIL ADDRESS",
      title: "Let's Talk",
      detail: "sangramkumarmohapatra645@gmail.com",
      link: "mailto:sangramkumarmohapatra645@gmail.com",
    },
    {
      icon: Code2,
      label: "GITHUB PROFILE",
      title: "Explore My Code",
      detail: "Projects & development",
      link: "https://github.com/sangramkumar2007",
    },
    {
      icon: ExternalLink,
      label: "LINKEDIN PROFILE",
      title: "Connect Professionally",
      detail: "Let's grow our network",
      link: "https://www.linkedin.com/in/sangram-kumar-mohapatra-346a47375/",
    },
  ];

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-8 md:py-32"
    >
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-blue-500/[0.09] blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-cyan-400/[0.08] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-400 shadow-[0_0_12px_#00d9ff]" />

            <span className="font-mono text-xs tracking-[0.25em] text-cyan-300">
              LET'S CONNECT
            </span>
          </div>

          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Let's Build Something{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Together.
              </span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-slate-400 sm:text-base">
              Have an opportunity, a project idea, or simply want
              to talk about technology? I'd love to hear from you.
            </p>
          </div>
        </motion.div>

        {/* Main layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">

          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0"
          >
            <div className="mb-7">
              <p className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-cyan-400">
                <Sparkles size={14} />
                GET IN TOUCH
              </p>

              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Find me here.
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                I'm open to meaningful conversations, learning
                opportunities and collaborations.
              </p>
            </div>

            <div className="space-y-4">
              {contacts.map((contact, index) => {
                const Icon = contact.icon;

                return (
                  <motion.a
                    key={contact.label}
                    href={contact.link}
                    target={contact.link.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      contact.link.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.25 }}
                    className="group relative block min-w-0"
                  >
                    {/* Glow edge */}
                    <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-cyan-400/20 to-blue-500/10 opacity-40 blur-[1px] transition duration-300 group-hover:opacity-100 group-hover:blur-[2px]" />

                    <div className="relative flex min-w-0 items-center gap-4 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0b1526]/95 p-4 transition duration-300 group-hover:border-cyan-300/35 sm:p-5">

                      <div className="shrink-0 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] p-3.5 transition duration-300 group-hover:border-cyan-400/50 group-hover:shadow-[0_0_20px_rgba(0,217,255,0.12)]">
                        <Icon size={23} className="text-cyan-300" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="mb-1 font-mono text-[9px] tracking-[0.18em] text-cyan-400/70">
                          {contact.label}
                        </p>

                        <h4 className="text-sm font-semibold text-white sm:text-base">
                          {contact.title}
                        </h4>

                        <p className="mt-1 break-all text-xs leading-5 text-slate-400">
                          {contact.detail}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={19}
                        className="shrink-0 text-slate-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300"
                      />
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Availability panel */}
            <div className="mt-6 rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.035] p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-cyan-400/10 p-2">
                  <MessageCircle size={18} className="text-cyan-300" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Open to conversations
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Opportunities, technology and collaboration.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative min-w-0"
          >
            <div className="absolute -inset-px rounded-[23px] bg-gradient-to-br from-cyan-400/30 via-blue-500/10 to-violet-500/20 opacity-60 blur-[1px]" />

            <form
  ref={formRef}
  onSubmit={handleSubmit}
  className="relative space-y-6 rounded-[22px] border border-white/[0.10] bg-[#0b1526]/95 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-8"
>
              {/* Form heading */}
              <div className="mb-8 border-b border-white/[0.08] pb-6">
                <div className="mb-4 flex items-center justify-between">
                  <p className="font-mono text-xs tracking-[0.2em] text-cyan-400">
                    SEND A MESSAGE
                  </p>

                  <Send size={18} className="text-cyan-400" />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Let's start a conversation.
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Fill in the details below to introduce yourself.
                </p>
              </div>

              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-white/[0.09] bg-[#070f1e] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:shadow-[0_0_18px_rgba(0,217,255,0.07)]"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Email
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="w-full rounded-xl border border-white/[0.09] bg-[#070f1e] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:shadow-[0_0_18px_rgba(0,217,255,0.07)]"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your idea or opportunity..."
                  required
                  className="w-full resize-y rounded-xl border border-white/[0.09] bg-[#070f1e] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:shadow-[0_0_18px_rgba(0,217,255,0.07)]"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSending}
                className="group flex w-full items-center justify-center gap-3 rounded-xl border border-cyan-300/30 bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-4 text-sm font-bold text-[#04101d] shadow-[0_0_25px_rgba(0,217,255,0.12)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(0,217,255,0.22)] disabled:cursor-not-allowed disabled:opacity-60">
                {isSending ? "Sending..." : "Send Message"}

                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>

              {status && (
                  <p className="text-center text-sm text-cyan-300">
                    {status}
                  </p>
                )}
            </form>
          </motion.div>

        </div>

        {/* Closing line */}
        <div className="mt-20 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

          <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500">
            THANK YOU FOR VISITING
          </span>

          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
        </div>

      </div>
    </section>
  );
}

export default Contact;
