
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Mail,
  Phone,
  MapPin,
  Sun,
  Moon,
  Star,
  Menu,
  X,
  MessageCircle,
  Car,
  Package,
  Factory,
  Hammer,
  Globe
} from "lucide-react";

const site = {
  name: "Ethio Trade Venture Plc",
  tagline: "Connecting Ethiopia to the world market.",
  primaryCTA: { label: "Get a free quote", href: "#contact" },
  secondaryCTA: { label: "Our work", href: "#work" },
  nav: [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  contacts: {
    email: "imports@ethiotradeventure.com",
    phone: "+251 900 000 000",
    whatsapp: "+251 9xx xxx xxx",
    address: "Bole, Addis Ababa, Ethiopia",
    mapLink: "https://maps.google.com/?q=Bole,+Addis+Ababa,+Ethiopia",
    website: "https://ethiotradeventure.com"
  },
  hero: {
    heading: "Connecting Ethiopia to the world market",
    subheading:
      "Import, procurement & logistics you can trust.",
    image:
      "https://images.unsplash.com/photo-1529336953121-adb2beb8e6a5?q=80&w=1600&auto=format&fit=crop",
  },
  services: [
    {
      icon: Car,
      title: "EV Vehicles Import",
      desc: "End‑to‑end sourcing and delivery of electric vehicles (retail & fleet).",
      bullets: ["Supplier qualification", "Shipping & customs", "Homologation & warranty liaison"],
    },
    {
      icon: Package,
      title: "Construction Materials & Instruments",
      desc: "Bulk materials, equipment, and testing instruments with verified QA docs.",
      bullets: ["Cement, steel & rebar", "Tools & instruments", "COA/CE/ISO compliance"],
    },
    {
      icon: Factory,
      title: "Industrial & Agricultural Raw Materials",
      desc: "Reliable inputs for factories and farms at competitive terms.",
      bullets: ["Chemicals & packaging", "Seeds & agro‑inputs", "MSDS/COA handling"],
    },
    {
      icon: Hammer,
      title: "General Contracting",
      desc: "Civil works and project delivery with transparent supervision.",
      bullets: ["Design‑build", "MEP coordination", "Site safety & QA"],
    },
    {
      icon: Globe,
      title: "Export Sourcing (Ethiopia)",
      desc: "Connect with vetted producers for Ethiopia’s export goods.",
      bullets: ["Coffee, oilseeds & pulses", "Leather & textiles", "Documentation & logistics"],
    },
  ],
  about: {
    heading: "Built by practitioners.",
    body:
      "Ethio Trade Venture Plc specializes in import logistics (EVs, construction materials, industrial & agricultural inputs), export sourcing from Ethiopia, and general contracting. We combine reliable supplier networks with compliant shipping, customs, and on‑site delivery.",
    stats: [
      { label: "Projects delivered", value: "120+" },
      { label: "Client NPS", value: "72" },
      { label: "Years combined exp.", value: "40+" },
    ],
  },
  work: [
    {
      title: "EV Fleet Procurement",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1400&auto=format&fit=crop",
      industry: "Transport",
      result: "10-city delivery network launched",
    },
    {
      title: "Materials Supply for Housing",
      image:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1400&auto=format&fit=crop",
      industry: "Construction",
      result: "On-time delivery across 5 regions",
    },
    {
      title: "Agro-inputs Distribution",
      image:
        "https://images.unsplash.com/photo-1556745753-b2904692b3cd?q=80&w=1400&auto=format&fit=crop",
      industry: "Agriculture",
      result: "Lead times reduced by 35%",
    },
  ],
  testimonials: [
    {
      name: "Sofia Tesfaye",
      title: "COO, Skyline Logistics",
      quote:
        "They didn't just ship—they solved real supply coverage issues and showed the numbers.",
    },
    {
      name: "David Kim",
      title: "Founder, FinchPay",
      quote:
        "World‑class execution. Clear communication. Delivered ahead of schedule.",
    },
    {
      name: "Liya Habte",
      title: "Head of Digital, Addis Retail",
      quote: "The new storefront doubled our mobile revenue in the first month.",
    },
  ],
  faqs: [
    {
      q: "How soon can we start?",
      a: "We can typically kick off within 1–2 weeks after a discovery call and scope alignment.",
    },
    {
      q: "Do you offer maintenance?",
      a: "Yes. We offer ongoing support plans for enhancements, monitoring, and incident response.",
    },
    {
      q: "How do you price projects?",
      a: "We provide fixed‑price proposals for well‑defined scopes, or monthly retainers for long‑term engagements.",
    },
  ],
  footerNote:
    "© " + new Date().getFullYear() + " Ethio Trade Venture Plc. All rights reserved.",
};

const cx = (...cls: (string | false | null | undefined)[]) => cls.filter(Boolean).join(" ");

function useDarkMode() {
  const [dark, setDark] = useState(true);
  return { dark, toggle: () => setDark((d) => !d) };
}

function Section({ id, className = "", children }: React.PropsWithChildren<{ id?: string; className?: string }>) {
  return (
    <section id={id} className={cx("py-20", className)}>
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </section>
  );
}

function Pill({ children }: React.PropsWithChildren) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
      {children}
    </span>
  );
}

function Card({ className = "", children }: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div className={cx("rounded-2xl border p-6 shadow-sm", className)}>{children}</div>
  );
}

function Button({ as: As = "a", href, onClick, size = "lg", children, className = "" }:
  { as?: any, href?: string, onClick?: any, size?: "sm"|"md"|"lg", children: React.ReactNode, className?: string }) {
  const sizes: Record<string,string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2",
    lg: "px-5 py-3 text-base",
  };
  const cls = cx(
    "inline-flex items-center justify-center gap-2 rounded-2xl border font-semibold transition",
    "hover:shadow-md active:scale-[0.99]",
    sizes[size],
    className
  );
  return (
    <As href={href} onClick={onClick} className={cls}>
      {children}
    </As>
  );
}

function Navbar({ dark, onToggle, open, setOpen }:
  { dark: boolean, onToggle: () => void, open: boolean, setOpen: (b:boolean)=>void }) {
  return (
    <div className="sticky top-0 z-50 border-b backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-black/40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href={site.contacts.website} className="flex items-center gap-2 text-xl font-bold">
          <span className="h-8 w-8 rounded-xl bg-gradient-to-tr from-blue-700 to-blue-500" />
          {site.name}
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {site.nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium opacity-80 hover:opacity-100">
              {n.label}
            </a>
          ))}
          <Button href={site.primaryCTA.href} className="bg-blue-600 text-white dark:bg-blue-500 dark:text-white">
            {site.primaryCTA.label}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <button
            onClick={onToggle}
            aria-label="Toggle theme"
            className="ml-2 rounded-xl border p-2"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="mx-auto max-w-6xl px-6 pb-4 md:hidden">
          <div className="flex flex-col gap-3">
            {site.nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm font-medium">
                {n.label}
              </a>
            ))}
            <div className="flex items-center gap-3">
              <Button href={site.primaryCTA.href} className="bg-blue-600 text-white dark:bg-blue-500 dark:text-white">
                {site.primaryCTA.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <button
                onClick={onToggle}
                aria-label="Toggle theme"
                className="rounded-xl border p-2"
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Hero() {
  return (
    <Section>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <Pill>
            <Star className="h-3.5 w-3.5" /> Trusted by growing teams
          </Pill>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl"
          >
            {site.hero.heading}
          </motion.h1>
          <p className="mt-4 text-lg opacity-80">{site.hero.subheading}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button href={site.primaryCTA.href} className="bg-blue-600 text-white dark:bg-blue-500 dark:text-white">
              {site.primaryCTA.label}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={site.secondaryCTA.href} className="bg-transparent">
              {site.secondaryCTA.label}
            </Button>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl border shadow-xl"
        >
          <img src={site.hero.image} alt="Hero" className="h-full w-full object-cover" />
        </motion.div>
      </div>
    </Section>
  );
}

function Services() {
  return (
    <Section id="services" className="bg-neutral-50 dark:bg-neutral-900/40">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold">What we do</h2>
        <p className="mt-2 opacity-80">Battle‑tested capabilities tailored to your goals.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {site.services.map((s) => (
          <Card key={s.title}>
            <div className="flex items-start gap-4">
              <div className="rounded-2xl border p-3">
                <s.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm opacity-80">{s.desc}</p>
                <ul className="mt-3 space-y-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm opacity-90">
                      <Check className="h-4 w-4" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">{site.about.heading}</h2>
          <p className="mt-3 opacity-80">{site.about.body}</p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {site.about.stats.map((s) => (
              <Card key={s.label} className="text-center">
                <div className="text-2xl font-extrabold">{s.value}</div>
                <div className="text-xs opacity-70">{s.label}</div>
              </Card>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border p-6 shadow-sm">
          <h3 className="text-lg font-semibold">Our principles</h3>
          <ul className="mt-3 space-y-3 text-sm">
            {["Outcomes over outputs", "Security by default", "Transparent communication"].map(
              (p) => (
                <li key={p} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4" /> <span className="opacity-90">{p}</span>
                </li>
              )
            )}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Work() {
  return (
    <Section id="work" className="bg-neutral-50 dark:bg-neutral-900/40">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold">Featured work</h2>
        <p className="mt-2 opacity-80">A few outcomes we’re proud of.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {site.work.map((w) => (
          <div key={w.title} className="group overflow-hidden rounded-3xl border">
            <img src={w.image} alt={w.title} className="h-56 w-full object-cover transition group-hover:scale-[1.02]" />
            <div className="p-5">
              <div className="text-xs opacity-70">{w.industry}</div>
              <div className="mt-1 text-lg font-semibold">{w.title}</div>
              <div className="mt-1 text-sm opacity-80">{w.result}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section id="testimonials">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold">Loved by clients</h2>
        <p className="mt-2 opacity-80">Here’s what partners say about working with us.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {site.testimonials.map((t) => (
          <Card key={t.name}>
            <p className="italic opacity-90">“{t.quote}”</p>
            <div className="mt-4">
              <div className="font-semibold">{t.name}</div>
              <div className="text-xs opacity-70">{t.title}</div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function FAQ() {
  return (
    <Section id="faq" className="bg-neutral-50 dark:bg-neutral-900/40">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold">FAQ</h2>
        <p className="mt-2 opacity-80">Quick answers to common questions.</p>
      </div>
      <div className="space-y-3">
        {site.faqs.map((f) => (
          <details key={f.q} className="rounded-2xl border p-4">
            <summary className="cursor-pointer text-sm font-semibold">{f.q}</summary>
            <p className="mt-2 text-sm opacity-90">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  function fakeSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <Section id="contact">
      <div className="grid items-start gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Let’s talk</h2>
          <p className="mt-2 opacity-80">
            Tell us a bit about your goals. We’ll get back within one business day.
          </p>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center gap-2 opacity-90">
              <Mail className="h-4 w-4" />
              <a href={`mailto:${site.contacts.email}`} className="underline">
                {site.contacts.email}
              </a>
            </div>
            <div className="flex items-center gap-2 opacity-90">
              <Phone className="h-4 w-4" /> {site.contacts.phone}
            </div>
            <div className="flex items-center gap-2 opacity-90">
              <MessageCircle className="h-4 w-4" />
              <a href={`https://wa.me/${site.contacts.whatsapp.replace(/\\D/g, "")}`} className="underline">
                WhatsApp: {site.contacts.whatsapp}
              </a>
            </div>
            <div className="flex items-center gap-2 opacity-90">
              <MapPin className="h-4 w-4" />
              <a href={site.contacts.mapLink} className="underline">
                {site.contacts.address}
              </a>
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            {[
              { label: "Website", href: site.contacts.website },
              { label: "LinkedIn", href: "https://linkedin.com" },
              { label: "Facebook", href: "https://facebook.com" },
              { label: "Instagram", href: "https://instagram.com" },
            ].map((s) => (
              <a
                key={s.label}
                className="rounded-xl border px-3 py-1.5 text-sm font-medium"
                href={s.href}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <Card>
          {sent ? (
            <div className="text-center">
              <h3 className="text-xl font-semibold">Thanks! 🎉</h3>
              <p className="mt-2 text-sm opacity-80">
                Your message has been recorded. We’ll reach out shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={fakeSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">Name</label>
                <input
                  required
                  type="text"
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2"
                  placeholder="Jane Doe"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">Email</label>
                  <input
                    required
                    type="email"
                    className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2"
                    placeholder="jane@company.com"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Phone</label>
                  <input
                    type="tel"
                    className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2"
                    placeholder="+251 9xx xxx xxx"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">What do you need?</label>
                <textarea
                  required
                  rows={4}
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2"
                  placeholder="Tell us about your project, goals, and timeline."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-2xl border bg-blue-600 px-5 py-3 font-semibold text-white transition hover:shadow-md dark:bg-blue-500 dark:text-white"
              >
                Send message
              </button>
            </form>
          )}
        </Card>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-2 text-sm opacity-80">
          <span className="h-6 w-6 rounded-lg bg-gradient-to-tr from-blue-700 to-blue-500" />
          <span>{site.footerNote}</span>
        </div>
        <nav className="flex flex-wrap items-center gap-4 text-sm opacity-80">
          {site.nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export default function App() {
  const { dark, toggle } = useDarkMode();
  const [open, setOpen] = useState(false);
  const themeClass = useMemo(() => (dark ? "dark" : ""), [dark]);

  return (
    <div className={themeClass}>
      <div className="min-h-dvh bg-white text-black antialiased dark:bg-neutral-950 dark:text-white">
        <Navbar dark={dark} onToggle={toggle} open={open} setOpen={setOpen} />
        <Hero />
        <Services />
        <About />
        <Work />
        <Testimonials />
        <FAQ />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
