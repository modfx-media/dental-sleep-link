"use client";


import { cmsT, cmsD, cmsS } from "@/lib/cms/content-client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Rocket,
  Workflow,
  Receipt,
  PackageCheck,
  Compass,
  Check,
  ArrowUpRight,
  Scale,
} from "lucide-react";
import { BOOKING_URL, CTA, OWNERSHIP, SPENCER_STUDY_CLUB, SUPPORT } from "@/lib/seo";

const STEPS = [
  {
    id: "planning",
    number: "01",
    tag: "Implementation",
    icon: Rocket,
    title: "Work runs in parallel from the start",
    body:
      "Credentialing, setup, and remote training run at the same time, so work starts right away. For a typical new program, hands-on training happens around months three or four, depending on readiness. Credentialing may take approximately six months, with timing varying by payer and practice. Practices already providing sleep services may follow a different timeline.",
    bullets: [
      "Credentialing, setup, and remote training together",
      "Hands-on training around months 3 to 4",
      "Credentialing approximately six months",
      "Different timeline for existing sleep programs",
    ],
    image: "/images/the-model/step-1-v2.png",
    imageAlt: "Implementation planning conversation",
    metric: { value: "Mo. 3 to 4", label: "Typical hands-on training" },
  },
  {
    id: "capacity",
    number: "02",
    tag: "Capacity",
    icon: Workflow,
    title: "Build on your existing team",
    body:
      "We look at staffing and protected clinical time together during planning, and name an internal team champion who keeps the sleep program moving day to day.",
    bullets: [
      "Capacity reviewed up front",
      "Protected clinical time",
      "Internal team champion",
      "Staffing plan that fits your practice",
    ],
    image: "/images/the-model/step-2-v3.png",
    imageAlt: "Practice team capacity planning",
    metric: { value: "Planned", label: "Staffing and capacity" },
  },
  {
    id: "billing",
    number: "03",
    tag: "Billing",
    icon: Receipt,
    title: "Credentialing and medical billing support",
    body:
      "Dental Sleep Link coordinates credentialing with medical payers and handles claims submission, follow-up, and reporting. Collections vary by payer, coverage, documentation, and patient responsibility.",
    bullets: [
      "Credentialing coordination",
      "Claims submission and follow-up",
      "Claim status tracking",
      "Collections reporting",
    ],
    image: "/images/the-model/step-3-v2.webp",
    imageAlt: "Medical billing support",
    metric: { value: "Ongoing", label: "Medical billing support" },
  },
  {
    id: "clinical",
    number: "04",
    tag: "Clinical",
    icon: PackageCheck,
    title: "Clinicians oversee the appliance",
    body:
      "Treating clinicians select, fit, adjust, and oversee appliances. Dental Sleep Link coordinates the nonclinical support around that care, and the practice keeps its own name and brand.",
    bullets: [
      "Dentist selects and fits",
      "Dentist adjusts and oversees",
      "Dental Sleep Link coordinates nonclinical support",
      "Lab cost remains a practice cost",
    ],
    image: "/images/the-model/step-4-v2.jpg",
    imageAlt: "Clinician-directed appliance care",
    metric: { value: "Practice", label: "Clinical responsibility" },
  },
  {
    id: "funds",
    number: "05",
    tag: "Ongoing",
    icon: Compass,
    title: "Ongoing support as your program grows",
    body:
      "Implementation includes in-office team training. After launch, Dental Sleep Link stays with your practice with ongoing remote support, medical billing, and credentialing coordination, so your team can build and grow its sleep program. Any additional on-site support is defined in your agreement.",
    bullets: [
      "In-office team training at implementation",
      "Ongoing remote support",
      "Ongoing credentialing coordination",
      "Ongoing medical billing",
    ],
    image: "/images/the-model/step-5.jpg",
    imageAlt: "Ongoing support planning discussion",
    metric: { value: "$6,200", label: "Spencer Study Club value, included" },
  },
];

const MARQUEE_ITEMS = [
  "Credential",
  "Set up",
  "Train remotely",
  "Train in office",
  "Launch and grow",
];

export default function TheModel() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-navy py-14 sm:py-20 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(1100px 600px at 80% 20%, rgba(42,191,191,0.20), transparent 60%), radial-gradient(900px 500px at 10% 90%, rgba(42,191,191,0.12), transparent 60%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 50%, #000 30%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 50%, #000 30%, transparent 80%)",
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-32 right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-teal/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-6">
          <motion.nav
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-white/50"
            aria-label={cmsT("theModel","t1","Breadcrumb")}
          >
            <Link href={cmsT("theModel","t2","/")} className="hover:text-teal">
              {cmsT("theModel","t3","Home")}</Link>
            <span className="text-white/30">/</span>
            <span className="text-teal">{cmsT("theModel","t4","The Model")}</span>
          </motion.nav>

          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-teal ring-1 ring-teal/30 backdrop-blur"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal" />
            </span>
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {cmsT("theModel","t5","How the partnership works")}</motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-[2.1rem] font-bold leading-[1.1] tracking-tight text-white sm:mt-6 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {cmsT("theModel","t6","A structured")}{" "}
            <span className="bg-gradient-to-r from-teal to-teal-light bg-clip-text text-transparent">
              {cmsT("theModel","t7","implementation plan")}</span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:mt-6 sm:text-lg"
          >
            {cmsT("theModel","t8","Credentialing, setup, and remote training run in parallel from the start, with hands-on training typically around months three or four. Your practice keeps its own brand, its clinical care, and its appliance payments.")}</motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href={cmsS("BOOKING_URL",BOOKING_URL)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal/30 transition-transform hover:scale-105"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">{cmsT("theModel","t9","Book a call")}</span>
              <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#steps"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-teal hover:text-teal"
            >
              {cmsT("theModel","t10","See the 5 steps")}</Link>
          </motion.div>

          {/* Quick anchor pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            {cmsD("theModel","STEPS",STEPS).map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/70 backdrop-blur transition-all hover:border-teal hover:text-teal"
              >
                {p.number} · {p.tag}
              </a>
            ))}
          </motion.div>

          {/* Featured hero image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="relative mx-auto mt-16 max-w-5xl"
          >
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-[2px] rounded-[2rem] opacity-50"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(42,191,191,0.6), rgba(42,191,191,0) 28%, rgba(42,191,191,0) 72%, rgba(42,191,191,0.6))",
              }}
            />
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] bg-navy ring-1 ring-white/10 shadow-2xl shadow-teal/10">
              <Image
                src={cmsT("theModel","t11","/images/the-model/hero-v2.png")}
                alt={cmsT("theModel","t12","Dental sleep model overview")}
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 90vw"
                className="object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent"
              />
              <motion.span
                aria-hidden="true"
                animate={{ y: ["-10%", "110%"] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatType: "reverse",
                }}
                className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-teal to-transparent opacity-60"
              />
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="absolute right-6 top-6 rounded-full bg-teal px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-white shadow-lg shadow-teal/30"
              >
                {cmsT("theModel","t13","5 steps")}</motion.span>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="absolute bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-xl ring-1 ring-navy/5 backdrop-blur"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal to-teal-dark text-white">
                  <Workflow className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-lg font-bold leading-none text-navy">
                    {cmsT("theModel","t14","In parallel")}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-navy/60">
                    {cmsT("theModel","t15","Credentialing, setup, training")}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Marquee */}
        <div className="relative mt-20 border-y border-white/10 bg-navy-mid/40 py-5">
          <div className="relative overflow-hidden">
            <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.25em] text-white/70">
              {[...Array(2)].map((_, dup) => (
                <div key={dup} className="flex items-center gap-10">
                  {cmsD("theModel","MARQUEE_ITEMS",MARQUEE_ITEMS).map((item, i) => (
                    <span key={`${dup}-${i}`} className="flex items-center gap-10">
                      <span>{item}</span>
                      <span className="text-teal">★</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STEPS STACK */}
      <section id="steps" className="relative scroll-mt-32 bg-white py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(900px 500px at 100% 0%, rgba(42,191,191,0.10), transparent 60%), radial-gradient(700px 400px at 0% 100%, rgba(42,191,191,0.08), transparent 60%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(11,31,58,0.10) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 70% 70% at 50% 50%, #000 30%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 70% at 50% 50%, #000 30%, transparent 80%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Center timeline spine (desktop) */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 lg:block"
            >
              <div className="h-full w-full bg-gradient-to-b from-transparent via-teal/30 to-transparent" />
              <motion.span
                animate={{ y: ["0%", "100%"] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-0 h-32 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-teal to-transparent"
              />
            </div>

            <div className="space-y-24">
              {cmsD("theModel","STEPS",STEPS).map((p, i) => {
                const Icon = p.icon;
                const reverse = i % 2 === 1;
                return (
                  <div key={p.id} id={p.id} className="scroll-mt-32 relative">
                    {/* Timeline node */}
                    <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block z-10">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative flex h-12 w-12 items-center justify-center"
                      >
                        <span className="absolute inset-0 rounded-full bg-teal/20" />
                        <motion.span
                          animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
                          transition={{ duration: 2.5, repeat: Infinity }}
                          className="absolute inset-0 rounded-full bg-teal/30"
                        />
                        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-teal text-[10px] font-bold text-white ring-4 ring-white">
                          {p.number}
                        </span>
                      </motion.div>
                    </div>

                    <div
                      className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
                        reverse ? "lg:[&>div:first-child]:order-2" : ""
                      }`}
                    >
                      {/* IMAGE PANEL */}
                      <motion.div
                        initial={{ opacity: 0, x: reverse ? 40 : -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                      >
                        <motion.span
                          aria-hidden="true"
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-80px" }}
                          transition={{ duration: 0.8, delay: 0.1 }}
                          className={`pointer-events-none absolute -top-8 z-0 select-none text-[4.5rem] font-black leading-none tracking-tighter sm:-top-12 sm:text-[7rem] lg:text-[10rem] ${
                            reverse ? "-right-2" : "-left-2"
                          }`}
                          style={{
                            WebkitTextStroke: "2px rgba(42,191,191,0.30)",
                            color: "transparent",
                          }}
                        >
                          {p.number}
                        </motion.span>

                        <div className="relative">
                          <motion.div
                            aria-hidden="true"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                            className="absolute -inset-[2px] rounded-[2rem] opacity-50"
                            style={{
                              background:
                                "conic-gradient(from 0deg, rgba(42,191,191,0.6), rgba(42,191,191,0) 28%, rgba(42,191,191,0) 72%, rgba(42,191,191,0.6))",
                            }}
                          />
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-navy ring-1 ring-teal/20 shadow-2xl shadow-navy/10">
                            <Image
                              src={p.image}
                              alt={p.imageAlt}
                              fill
                              sizes="(min-width: 1024px) 560px, 90vw"
                              className="object-cover transition-transform duration-700 hover:scale-105"
                            />
                            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/30 to-transparent" />
                            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-teal/15 via-transparent to-navy/40" />

                            <motion.div
                              aria-hidden="true"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-dashed border-teal/30"
                            />
                            <motion.div
                              aria-hidden="true"
                              animate={{ rotate: -360 }}
                              transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
                              className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full border border-dotted border-teal/30"
                            />
                            <motion.span
                              aria-hidden="true"
                              animate={{ y: ["-10%", "110%"] }}
                              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
                              className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-teal to-transparent opacity-70"
                            />

                            <div className="absolute left-5 top-5 z-10">
                              <motion.span
                                aria-hidden="true"
                                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute inset-0 rounded-2xl bg-teal/40"
                              />
                              <motion.span
                                whileHover={{ rotate: 8, scale: 1.05 }}
                                className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal to-teal-dark text-white shadow-2xl shadow-teal/40 ring-1 ring-white/30"
                              >
                                <Icon className="h-7 w-7" aria-hidden="true" />
                              </motion.span>
                            </div>

                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: 0.4 }}
                              className="absolute bottom-6 left-6 rounded-2xl bg-white/95 px-4 py-3 shadow-lg ring-1 ring-navy/5 backdrop-blur"
                            >
                              <p className="text-2xl font-bold leading-none text-teal-dark">
                                {p.metric.value}
                              </p>
                              <p className="mt-1 text-[10px] uppercase tracking-wider text-navy/60">
                                {p.metric.label}
                              </p>
                            </motion.div>

                            <span className="absolute right-5 top-5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-white backdrop-blur ring-1 ring-white/25">
                              {p.number} {cmsT("theModel","t16"," / 05")}</span>
                            <span className="absolute bottom-6 right-6 rounded-full bg-teal px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-teal/30">
                              {p.tag}
                            </span>
                          </div>
                        </div>
                      </motion.div>

                      {/* COPY PANEL */}
                      <motion.div
                        initial={{ opacity: 0, x: reverse ? -40 : 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-5xl font-black leading-none text-teal-dark">
                            {p.number}
                          </span>
                          <span className="h-px flex-1 bg-gradient-to-r from-teal/60 to-transparent" />
                          <span className="rounded-full bg-teal/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-teal-dark ring-1 ring-teal/20">
                            {p.tag}
                          </span>
                        </div>
                        <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                          {p.title}
                        </h2>
                        <p className="mt-5 text-lg leading-relaxed text-navy/70">
                          {p.body}
                        </p>
                        <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                          {p.bullets.map((b, k) => (
                            <motion.li
                              key={b}
                              initial={{ opacity: 0, x: -16 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true, margin: "-60px" }}
                              transition={{ duration: 0.4, delay: k * 0.06 }}
                              className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-navy/10 shadow-sm transition-all hover:shadow-md hover:ring-teal/40"
                            >
                              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal to-teal-dark text-white shadow-sm">
                                <Check className="h-3 w-3" aria-hidden="true" />
                              </span>
                              <span className="text-sm font-medium text-navy/80">{b}</span>
                            </motion.li>
                          ))}
                        </ul>
                        <Link
                          href={cmsS("BOOKING_URL",BOOKING_URL)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group mt-8 inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/10 px-5 py-2.5 text-sm font-semibold text-teal-dark backdrop-blur transition-all hover:border-teal hover:bg-teal hover:text-white"
                        >
                          {cmsT("theModel","t17","Book a call")}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FUTURE LIQUIDITY / STRATEGIC EVENTS */}
      <section className="relative scroll-mt-32 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-navy/10 bg-gradient-to-br from-teal-light/40 via-white to-white p-8 ring-1 ring-navy/5 sm:p-12"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal to-teal-dark text-white shadow-lg shadow-teal/30">
                <Scale className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-teal-dark">
                  {cmsT("theModel","t18","Your practice, your brand")}</p>
                <h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
                  {cmsT("theModel","t19","Ownership, services, and fees")}</h2>
                <p className="mt-4 text-sm leading-relaxed text-navy/70 sm:text-base">
                  {cmsS("OWNERSHIP",OWNERSHIP)} {cmsT("theModel","t20"," There is an implementation fee and an ongoing service fee. Details are discussed during a consultation.")}{" "}{cmsS("SUPPORT",SUPPORT).onsite}
                </p>
                <ul className="mt-5 grid gap-2 text-sm text-navy/75 sm:grid-cols-2">
                  {[
                    "Implementation fee to launch your sleep program",
                    "Ongoing service fee for continuing support",
                    "Spencer Study Club membership included, a $6,200 value",
                    cmsS("SPENCER_STUDY_CLUB",SPENCER_STUDY_CLUB).term,
                    "Fee details discussed during a consultation",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="relative overflow-hidden bg-navy py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(900px 500px at 50% 50%, rgba(42,191,191,0.18), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal to-teal-dark p-10 text-center shadow-2xl shadow-teal/30 sm:p-14"
          >
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/20 blur-3xl"
            />
            <h2 className="relative text-3xl font-bold text-white sm:text-4xl">
              {cmsS("CTA",CTA).headline}
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/80">
              {cmsS("CTA",CTA).action}
            </p>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={cmsS("BOOKING_URL",BOOKING_URL)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-teal-dark shadow-lg transition-transform hover:scale-105"
              >
                {cmsS("CTA",CTA).button}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={cmsT("theModel","t21","/what-you-get")}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {cmsT("theModel","t22","See what you get")}</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
