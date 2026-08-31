"use client";

import { motion } from "motion/react";
import content from "@/content/site.json";
import ThemeToggle from "./theme-toggle";
import ScrollToTop from "./scroll-to-top";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
} as const;

const heroItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
} as const;

function Avatar() {
  return (
    <motion.svg
      whileHover={{ rotate: -4, scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Illustrated avatar"
      className="h-16 w-16 cursor-default"
    >
      <circle cx="32" cy="32" r="32" className="fill-rose-50 dark:fill-neutral-900" />
      <path
        d="M32 9c-11 0-18 8-18 20 0 7 2 13 6 17l1-11c0-9 4-15 11-15s11 6 11 15l1 11c4-4 6-10 6-17 0-12-7-20-18-20Z"
        fill="#2B2118"
      />
      <ellipse cx="32" cy="33" rx="11" ry="13" fill="#E8B384" />
      <circle cx="27.5" cy="33" r="1.6" fill="#2B2118" />
      <circle cx="36.5" cy="33" r="1.6" fill="#2B2118" />
      <path
        d="M27 40c2 2 8 2 10 0"
        stroke="#2B2118"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </motion.svg>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="group relative py-1 text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
    >
      {label}
      <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-rose-500 transition-transform duration-300 group-hover:scale-x-100" />
    </a>
  );
}

const linkClass =
  "underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-rose-600 hover:decoration-rose-600 dark:decoration-neutral-700 dark:hover:text-rose-400 dark:hover:decoration-rose-400";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/90 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4 sm:px-6 sm:py-5">
          <a
            href="#top"
            className="font-signature text-2xl leading-none text-rose-600 sm:text-3xl dark:text-rose-400"
          >
            {content.name}
          </a>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <nav className="flex flex-wrap gap-4 text-sm sm:gap-6">
              {content.nav.map((item) => (
                <NavLink key={item.href} href={item.href} label={item.label} />
              ))}
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-24 -z-10 flex justify-center"
          >
            <div className="h-72 w-72 rounded-full bg-rose-200/50 blur-3xl sm:h-96 sm:w-96 dark:bg-rose-500/10" />
          </div>
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="show"
            className="mx-auto max-w-4xl px-4 pb-16 pt-16 sm:px-6 sm:pb-28 sm:pt-28"
          >
            <motion.div variants={heroItem}>
              <Avatar />
            </motion.div>
            <motion.h1
              variants={heroItem}
              className="mt-8 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              {content.hero.greeting}{" "}
              <span className="font-signature text-rose-600 dark:text-rose-400">
                {content.name}
              </span>
              .
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-4 max-w-xl text-lg text-neutral-600 dark:text-neutral-400"
            >
              {content.hero.tagline}
            </motion.p>
            <motion.div
              variants={heroItem}
              className="mt-8 flex flex-wrap gap-4 text-sm font-medium"
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={content.hero.ctaPrimary.href}
                className="rounded-full bg-rose-600 px-5 py-2.5 text-white transition-colors hover:bg-rose-700"
              >
                {content.hero.ctaPrimary.label}
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={content.hero.ctaSecondary.href}
                className="rounded-full border border-neutral-300 px-5 py-2.5 transition-colors hover:border-rose-400 hover:text-rose-600 dark:border-neutral-700 dark:hover:border-rose-400 dark:hover:text-rose-400"
              >
                {content.hero.ctaSecondary.label}
              </motion.a>
            </motion.div>
          </motion.div>
        </section>

        <motion.section
          id="about"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="scroll-mt-20 border-t border-neutral-200 dark:border-neutral-800"
        >
          <div className="mx-auto grid max-w-4xl gap-6 px-4 py-16 sm:grid-cols-[1fr_2fr] sm:px-6 sm:py-20">
            <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-500">
              About
            </h2>
            <p className="max-w-2xl text-neutral-700 dark:text-neutral-300">
              {content.about}
            </p>
          </div>
        </motion.section>

        <motion.section
          id="education"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="scroll-mt-20 border-t border-neutral-200 dark:border-neutral-800"
        >
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-500">
              Education
            </h2>
            <div className="mt-8 divide-y divide-neutral-200 dark:divide-neutral-800">
              {content.education.map((item) => (
                <div key={item.degree} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-medium">{item.degree}</h3>
                    <span className="shrink-0 text-sm text-neutral-500">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.school}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm text-neutral-600 dark:text-neutral-400">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="research"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="scroll-mt-20 border-t border-neutral-200 dark:border-neutral-800"
        >
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-500">
              Research Interests
            </h2>
            <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 dark:border-neutral-800 dark:bg-neutral-800">
              {content.interests.map((item) => (
                <div
                  key={item.title}
                  className="bg-white p-6 transition-colors hover:bg-rose-50/60 dark:bg-neutral-950 dark:hover:bg-neutral-900"
                >
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="work"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="scroll-mt-20 border-t border-neutral-200 dark:border-neutral-800"
        >
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-500">
              Selected Work
            </h2>
            <div className="mt-8 divide-y divide-neutral-200 dark:divide-neutral-800">
              {content.work.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="group block py-6 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-medium transition-colors group-hover:text-rose-600 dark:group-hover:text-rose-400">
                      {item.title}
                    </h3>
                    <span className="shrink-0 text-sm text-neutral-500">
                      {item.venue}
                    </span>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm text-neutral-600 dark:text-neutral-400">
                    {item.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="border-t border-neutral-200 dark:border-neutral-800"
        >
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-500">
              Skills
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {content.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-neutral-300 px-4 py-1.5 text-sm transition-colors hover:border-rose-400 hover:text-rose-600 dark:border-neutral-700 dark:hover:border-rose-400 dark:hover:text-rose-400"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      <motion.footer
        id="contact"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="scroll-mt-20 border-t border-neutral-200 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
          <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-500">
            Contact
          </h2>
          <p className="mt-4 max-w-md text-neutral-700 dark:text-neutral-300">
            {content.contact.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium sm:gap-x-8">
            <a href={`mailto:${content.contact.email}`} className={linkClass}>
              {content.contact.email}
            </a>
            {content.contact.links.map((link) => (
              <a key={link.label} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}
          </div>
          <p className="mt-12 text-sm text-neutral-500">
            ©{" "}
            {new Date().getFullYear()}{" "}
            <span className="font-signature text-base text-rose-600 dark:text-rose-400">
              {content.name}
            </span>
            . Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </motion.footer>

      <ScrollToTop />
    </div>
  );
}
