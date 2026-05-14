import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  DatabaseBackup,
  GraduationCap,
  HeartPulse,
  Layers3,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingCart,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const navLinks = ["Home", "About", "Services", "Solutions", "Technologies", "Contact"];

const heroSlides = [
  {
    eyebrow: "Cloud infrastructure, engineered for momentum",
    title: "Cloud Infrastructure Solutions",
    body: "Design, deploy, and operate resilient cloud foundations for fast-moving digital teams.",
  },
  {
    eyebrow: "Performance meets operational confidence",
    title: "Secure & Scalable Cloud Hosting",
    body: "Elastic hosting environments with layered security, observability, and predictable uptime.",
  },
  {
    eyebrow: "Ship reliably without manual bottlenecks",
    title: "Managed DevOps & CI/CD",
    body: "Automated delivery pipelines, container workflows, and release systems built for growth.",
  },
  {
    eyebrow: "Modernize without losing control",
    title: "Enterprise Cloud Migration",
    body: "Structured migration roadmaps that reduce risk while moving workloads to modern platforms.",
  },
];

const services = [
  ["Cloud Infrastructure Setup", Cloud, "Architecture, provisioning, networking, monitoring, and production readiness."],
  ["DevOps Automation", Code2, "CI/CD pipelines, IaC workflows, release automation, and environment orchestration."],
  ["Cloud Security", LockKeyhole, "Identity, access, policy hardening, encryption, and continuous security posture checks."],
  ["Server Management", Server, "Linux administration, patching, resource tuning, alerts, and capacity planning."],
  ["Backup & Disaster Recovery", DatabaseBackup, "Snapshot plans, restore testing, recovery targets, and business continuity systems."],
  ["Kubernetes & Docker Deployment", Layers3, "Containerization, cluster setup, scaling policies, and deployment automation."],
];

const stats = [
  ["99.9%", "Uptime", Activity],
  ["24/7", "Support", MessageSquare],
  ["Secure", "Architecture", ShieldCheck],
  ["Scalable", "Infrastructure", Zap],
];

const technologies = ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Linux", "Cloudflare", "VMware"];

const industries = [
  ["Fintech", Building2],
  ["Healthcare", HeartPulse],
  ["E-commerce", ShoppingCart],
  ["Education", GraduationCap],
  ["SaaS", Cpu],
  ["Logistics", Truck],
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function scrollToSection(label) {
  const id = label === "Home" ? "home" : label.toLowerCase();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-navy/75 backdrop-blur-xl">
      <nav className="section-shell flex h-20 items-center justify-between">
        <button onClick={() => scrollToSection("Home")} className="flex items-center gap-3" aria-label="Go to home">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan-400 text-navy shadow-glow">
            <Cloud size={25} />
          </span>
          <span className="text-xl font-extrabold tracking-tight">NimbusCore</span>
        </button>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(link)}
              className="text-sm font-semibold text-slate-200 transition hover:text-cyan-300"
            >
              {link}
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollToSection("Contact")}
          className="hidden rounded-full bg-cyan-300 px-5 py-3 text-sm font-bold text-navy transition hover:bg-white lg:inline-flex"
        >
          Start a Project
        </button>

        <button
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 text-white lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/10 bg-navy/95 lg:hidden"
          >
            <div className="section-shell grid gap-2 py-5">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    scrollToSection(link);
                    setOpen(false);
                  }}
                  className="rounded-xl px-4 py-3 text-left font-semibold text-slate-200 hover:bg-white/10"
                >
                  {link}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function CloudIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="relative mx-auto h-[360px] w-full max-w-[520px] sm:h-[430px]"
    >
      <div className="absolute inset-6 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/5 blur-sm" />
      <div className="glass absolute left-6 right-6 top-12 rounded-3xl p-5 animate-float">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-200">Live Cloud Fabric</p>
            <p className="mt-2 text-2xl font-extrabold">Global Edge Cluster</p>
          </div>
          <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-200">Online</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[82, 64, 91].map((value, index) => (
            <div key={value} className="rounded-2xl border border-white/10 bg-white/[0.08] p-4">
              <Server className="mb-5 text-cyan-200" size={24} />
              <div className="h-2 rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: 1.2, delay: index * 0.18 }}
                  className="h-full rounded-full bg-cyan-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="glass absolute bottom-9 left-0 w-52 rounded-3xl p-5">
        <ShieldCheck className="text-cyan-300" />
        <p className="mt-4 text-sm font-bold">Zero-trust access layer</p>
        <p className="mt-1 text-xs text-slate-300">Policies synchronized</p>
      </div>
      <div className="glass absolute bottom-0 right-0 w-56 rounded-3xl p-5">
        <Rocket className="text-blue-300" />
        <p className="mt-4 text-sm font-bold">Pipeline acceleration</p>
        <p className="mt-1 text-xs text-slate-300">Deployments under control</p>
      </div>
      <span className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/25 animate-pulseLine" />
    </motion.div>
  );
}

function Hero() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % heroSlides.length);
    }, 4600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-radial-grid pt-24">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div className="section-shell relative grid items-center gap-12 py-20 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={slide}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-cyan-200">
                {heroSlides[slide].eyebrow}
              </p>
              <h1 className="max-w-4xl text-5xl font-extrabold leading-tight tracking-normal sm:text-6xl lg:text-7xl">
                <span className="gradient-text">{heroSlides[slide].title}</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">{heroSlides[slide].body}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={() => scrollToSection("Contact")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-300 px-7 py-4 font-bold text-navy shadow-glow transition hover:bg-white"
            >
              Get Started <ArrowRight size={19} />
            </button>
            <button
              onClick={() => scrollToSection("Services")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 font-bold text-white transition hover:border-cyan-300 hover:bg-white/10"
            >
              View Services
            </button>
          </div>

          <div className="mt-10 flex gap-3">
            {heroSlides.map((item, index) => (
              <button
                key={item.title}
                onClick={() => setSlide(index)}
                className={`h-2.5 rounded-full transition-all ${slide === index ? "w-12 bg-cyan-300" : "w-2.5 bg-white/30"}`}
                aria-label={`Show ${item.title}`}
              />
            ))}
          </div>
        </div>
        <CloudIllustration />
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, body }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-300">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">{title}</h2>
      {body && <p className="mt-5 text-lg leading-8 text-slate-300">{body}</p>}
    </motion.div>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[#07172c] py-24">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Services"
          title="Cloud operations designed for serious workloads"
          body="From greenfield infrastructure to production automation, every engagement is built around resilience, visibility, and speed."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, Icon, body], index) => (
            <motion.article
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="glass card-hover rounded-3xl p-7"
            >
              <div className="mb-7 grid h-14 w-14 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                <Icon size={28} />
              </div>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="overflow-hidden bg-navy py-24">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-2">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.55 }}>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-300">About</p>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">Infrastructure partners for teams that cannot afford guesswork.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            NimbusCore helps growing companies plan, migrate, automate, and operate cloud environments with a practical engineering mindset. We combine architecture strategy with hands-on delivery so platforms are secure, observable, and ready for scale.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {["Architecture-first planning", "Automation over repetition", "Security embedded early", "Clear ownership and reporting"].map((item) => (
              <div key={item} className="flex items-center gap-3 text-slate-200">
                <CheckCircle2 className="shrink-0 text-cyan-300" size={20} />
                <span className="font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative"
        >
          <div className="glass rounded-[2rem] p-6 sm:p-8">
            <div className="rounded-3xl bg-gradient-to-br from-cyan-300/20 via-blue-500/15 to-white/5 p-5">
              <div className="grid gap-4">
                {[["Compute", "74%"], ["Networking", "88%"], ["Security", "96%"]].map(([label, width]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-navy/40 p-5">
                    <div className="mb-4 flex justify-between text-sm font-bold">
                      <span>{label}</span>
                      <span className="text-cyan-200">{width}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1 }}
                        className="h-full rounded-full bg-cyan-300"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="glass absolute -bottom-9 left-4 rounded-3xl p-6 sm:left-10">
            <p className="text-5xl font-extrabold text-cyan-200">8+</p>
            <p className="mt-2 max-w-44 text-sm font-bold uppercase tracking-[0.18em] text-slate-200">
              Years of Cloud Excellence
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section id="solutions" className="bg-[#07172c] py-24">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Why choose us"
          title="Reliable cloud systems with measurable operating standards"
          body="We build platforms around uptime, response, security, and scale, then keep them observable."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label, Icon], index) => (
            <motion.div
              key={label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="glass card-hover rounded-3xl p-7 text-center"
            >
              <Icon className="mx-auto text-cyan-300" size={34} />
              <p className="mt-6 text-4xl font-extrabold">{value}</p>
              <p className="mt-2 font-semibold text-slate-300">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Technologies() {
  const logos = [...technologies, ...technologies];

  return (
    <section id="technologies" className="bg-navy py-24">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Technologies"
          title="Built across the cloud ecosystem"
          body="A practical toolchain spanning hyperscalers, containers, Linux, edge networking, and virtualization."
        />
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 py-5">
          <div className="flex w-max animate-scrollLogo gap-4 px-4">
            {logos.map((name, index) => (
              <div
                key={`${name}-${index}`}
                className="grid h-24 w-44 shrink-0 place-items-center rounded-2xl border border-white/10 bg-navy/60 text-lg font-extrabold text-slate-100"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="bg-[#07172c] py-24">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Industries"
          title="Cloud foundations for modern digital sectors"
          body="Infrastructure patterns adapted for regulated products, commerce platforms, learning systems, and operational software."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map(([name, Icon], index) => (
            <motion.div
              key={name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="glass card-hover flex items-center gap-5 rounded-3xl p-7"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-400/15 text-cyan-200">
                <Icon size={28} />
              </span>
              <h3 className="text-xl font-bold">{name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-radial-grid py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.55 }}>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-300">Contact</p>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">Plan your next cloud move.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Tell us what you are building, migrating, or stabilizing. We will help shape a cloud roadmap that fits your technical and business goals.
          </p>
          <div className="mt-8 grid gap-4">
            {[
              [Mail, "hello@nimbuscore.example"],
              [Phone, "+1 (555) 018-4420"],
              [MapPin, "Austin, Texas - Remote worldwide"],
            ].map(([Icon, text]) => (
              <div key={text} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <Icon className="text-cyan-300" />
                <span className="font-semibold text-slate-200">{text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="glass rounded-[2rem] p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <input className="rounded-2xl border border-white/10 bg-white/[0.08] px-5 py-4 outline-none transition placeholder:text-slate-400 focus:border-cyan-300" placeholder="Name" />
            <input type="email" className="rounded-2xl border border-white/10 bg-white/[0.08] px-5 py-4 outline-none transition placeholder:text-slate-400 focus:border-cyan-300" placeholder="Email" />
            <input className="rounded-2xl border border-white/10 bg-white/[0.08] px-5 py-4 outline-none transition placeholder:text-slate-400 focus:border-cyan-300 sm:col-span-2" placeholder="Phone" />
            <textarea className="min-h-36 rounded-2xl border border-white/10 bg-white/[0.08] px-5 py-4 outline-none transition placeholder:text-slate-400 focus:border-cyan-300 sm:col-span-2" placeholder="Message" />
          </div>
          <button type="button" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-300 px-7 py-4 font-bold text-navy shadow-glow transition hover:bg-white sm:w-auto">
            Send Message <ArrowRight size={19} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040d1b] py-12">
      <div className="section-shell grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan-400 text-navy">
              <Cloud size={25} />
            </span>
            <span className="text-xl font-extrabold">NimbusCore</span>
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-400">Premium cloud infrastructure, automation, and managed operations for modern companies.</p>
        </div>
        <FooterColumn title="Quick links" items={navLinks} />
        <FooterColumn title="Services" items={services.slice(0, 4).map(([title]) => title)} target="Services" />
        <div>
          <h3 className="font-bold">Social</h3>
          <div className="mt-5 flex gap-3">
            {["in", "X", "GH"].map((item) => (
              <a key={item} href="#" className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-sm font-bold text-slate-200 transition hover:border-cyan-300 hover:text-cyan-200">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="section-shell mt-10 border-t border-white/10 pt-7 text-sm text-slate-500">
        Copyright 2026 NimbusCore Cloud Infrastructure. All rights reserved.
      </div>
    </footer>
  );
}

function FooterColumn({ title, items, target }) {
  return (
    <div>
      <h3 className="font-bold">{title}</h3>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <button key={item} onClick={() => scrollToSection(target || item)} className="text-left text-sm text-slate-400 transition hover:text-cyan-200">
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Technologies />
        <Industries />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
