import {
  ArrowRight,
  CalendarCheck,
  Check,
  ExternalLink,
  MapPin,
  ShieldAlert,
} from "lucide-react";
import type { ElementType } from "react";
import { FAQAccordion } from "@/components/accordion";
import { Counter } from "@/components/counter";
import { FloatCard, Reveal } from "@/components/motion";
import { Navbar } from "@/components/navbar";
import {
  brand,
  carePathways,
  contactCards,
  faqs,
  features,
  floatingActions,
  footerLinks,
  heroCards,
  petCareTags,
  services,
  socials,
  stats,
  trustSignals,
} from "@/data/site";

function SectionHeader({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff2e73]">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-black tracking-tight text-[#17131a] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-[#6f5c66] sm:text-lg">{text}</p>
    </Reveal>
  );
}

function IconBadge({ icon: Icon }: { icon: ElementType }) {
  return (
    <span className="grid size-12 place-items-center rounded-2xl bg-[#fff0f5] text-[#ff2e73]">
      <Icon size={22} aria-hidden="true" />
    </span>
  );
}

export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-hidden bg-[#fffafb] text-[#17131a]">
      <Navbar />

      <section className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_20%,rgba(255,46,115,0.22),transparent_34%),radial-gradient(circle_at_82%_10%,rgba(84,156,255,0.18),transparent_30%),linear-gradient(135deg,#fffafb_0%,#fff1f6_48%,#f8fbff_100%)]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-full soft-grid opacity-70" />

        <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal>
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#ffd0dd] bg-white/70 px-4 py-2 text-sm font-bold text-[#8c3155] shadow-sm backdrop-blur">
              <ShieldAlert size={16} aria-hidden="true" />
              Concept built around APC&apos;s public care signals
            </div>
            <h1 className="mt-7 max-w-4xl text-4xl font-black tracking-tight text-[#17131a] sm:text-6xl lg:text-7xl">
              Advanced veterinary care for Kolkata pets, from checkups to urgent cases.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5f5058]">
              A premium single-page clinic experience for {brand.fullName}, designed to clarify
              branches, surface emergency care, and move pet parents toward the right call or visit.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {floatingActions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-black transition hover:-translate-y-0.5 ${
                    action.label.includes("Call")
                      ? "bg-[#ff2e73] text-white shadow-2xl shadow-pink-500/25"
                      : "border border-[#f3cbd7] bg-white/80 text-[#17131a] shadow-xl shadow-pink-950/5"
                  }`}
                >
                  <action.icon size={18} aria-hidden="true" />
                  {action.label}
                </a>
              ))}
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {heroCards.map((card) => (
                <div key={card.label} className="glass-panel rounded-[1.5rem] p-4">
                  <card.icon className="text-[#ff2e73]" size={22} aria-hidden="true" />
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-[#9a7685]">
                    {card.label}
                  </p>
                  <p className="mt-1 text-sm font-black text-[#17131a]">{card.value}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative">
            <div className="relative mx-auto max-w-xl rounded-[2.5rem] border border-white/80 bg-white/72 p-3 shadow-[0_35px_100px_rgba(109,50,72,0.2)] backdrop-blur-2xl">
              <div className="overflow-hidden rounded-[2rem] bg-[#17131a]">
                <div className="relative min-h-[520px] bg-[linear-gradient(140deg,rgba(255,46,115,0.88),rgba(23,19,26,0.92)),url('https://apcpetsclinic.com/wp-content/themes/apcpetclinic/img/apcpetclinic.jpg')] bg-cover bg-center p-6 text-white">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_16%,rgba(255,255,255,0.28),transparent_24%)]" />
                  <div className="relative flex items-center justify-between">
                    <span className="rounded-full bg-white/18 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur">
                      Clinic command view
                    </span>
                    <span className="rounded-full bg-white px-3 py-2 text-xs font-black text-[#ff2e73]">
                      noindex
                    </span>
                  </div>
                  <div className="relative mt-28 max-w-sm">
                    <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/75">
                      Urgent care flow
                    </p>
                    <h2 className="mt-3 text-4xl font-black tracking-tight">
                      Call, confirm branch, arrive prepared.
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-white/78">
                      Built for the exact moment a pet parent needs confidence, not clutter.
                    </p>
                  </div>
                  <div className="relative mt-10 grid gap-3">
                    {petCareTags.slice(0, 4).map((tag) => (
                      <div
                        key={tag.label}
                        className="flex items-center justify-between rounded-2xl bg-white/14 p-4 backdrop-blur"
                      >
                        <span className="flex items-center gap-3 text-sm font-bold">
                          <tag.icon size={18} aria-hidden="true" />
                          {tag.label}
                        </span>
                        <Check size={18} aria-hidden="true" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <FloatCard className="absolute -left-2 top-20 hidden rounded-3xl bg-white p-4 shadow-2xl shadow-pink-950/15 sm:block">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a7685]">Founder</p>
              <p className="mt-1 text-sm font-black text-[#17131a]">Dr. Aparajita C. Roy</p>
            </FloatCard>
            <FloatCard
              delay={0.7}
              className="absolute -right-3 bottom-16 hidden rounded-3xl bg-[#17131a] p-4 text-white shadow-2xl shadow-zinc-950/20 sm:block"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Signal</p>
              <p className="mt-1 text-sm font-black">Started in 2007</p>
            </FloatCard>
          </Reveal>
        </div>
      </section>

      <section id="services" className="py-20">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Services"
            title="Core care lines, mapped for real clinic demand."
            text="The mockup turns APC's broad public service list into clean, scannable pathways pet owners can understand quickly."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.04}>
                <article className="group h-full rounded-[2rem] border border-[#f4d4de] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-pink-950/10">
                  <IconBadge icon={service.icon} />
                  <h3 className="mt-6 text-xl font-black text-[#17131a]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#6f5c66]">{service.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#ff2e73]">
                    Design this pathway <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="glass-panel rounded-[2.5rem] p-8 lg:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff2e73]">About APC</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                A warmer, clearer face for an established Kolkata pet clinic.
              </h2>
              <p className="mt-5 text-base leading-8 text-[#6f5c66]">
                Public research positions APC around speciality veterinary care, referral support,
                emergency care, diagnostics, surgery, grooming, boarding, and preventive wellness.
                This concept keeps those facts visible while removing the friction caused by unclear
                branch and contact hierarchy.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {petCareTags.map((tag) => (
                  <span
                    key={tag.label}
                    className="inline-flex items-center gap-2 rounded-full border border-[#f3cbd7] bg-white/70 px-4 py-2 text-sm font-bold text-[#574751]"
                  >
                    <tag.icon size={16} className="text-[#ff2e73]" aria-hidden="true" />
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.05}>
                <div className="h-full rounded-[2rem] border border-[#f4d4de] bg-white p-6 shadow-sm">
                  <p className="font-mono text-4xl font-black text-[#ff2e73]">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 text-sm font-bold leading-6 text-[#6f5c66]">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-20">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Care model"
            title="Bento sections that solve the real conversion leaks."
            text="Instead of generic premium visuals, the design is shaped around the brief's biggest issues: branch clarity, emergency intent, trust, and local SEO consistency."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.05} className={feature.className}>
                <article className="relative h-full overflow-hidden rounded-[2rem] border border-[#f4d4de] bg-white p-7 shadow-sm">
                  <div className="absolute right-0 top-0 size-32 rounded-bl-full bg-[#fff0f5]" />
                  <IconBadge icon={feature.icon} />
                  <h3 className="relative mt-7 text-2xl font-black">{feature.title}</h3>
                  <p className="relative mt-3 max-w-xl text-sm leading-7 text-[#6f5c66]">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="access" className="py-20">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Care pathways"
            title="Portfolio-style cards without fake projects."
            text="These cards show the website flows Pantechsoft would design for APC using only public, brief-backed business signals."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {carePathways.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.06}>
                <article className="group overflow-hidden rounded-[2.25rem] border border-[#f4d4de] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-pink-950/10">
                  <div className="relative h-52 bg-[linear-gradient(135deg,#ff2e73,#17131a)] p-6 text-white">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.28),transparent_28%)]" />
                    <project.icon className="relative" size={34} aria-hidden="true" />
                    <p className="relative mt-16 text-xs font-bold uppercase tracking-[0.24em] text-white/70">
                      {project.eyebrow}
                    </p>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-black">{project.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#6f5c66]">{project.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Trust signals"
            title="Source-backed credibility, no invented reviews."
            text="The template includes testimonial-style cards, but the content is intentionally framed as public research signals rather than fabricated customer quotes."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {trustSignals.map((signal, index) => (
              <Reveal key={signal.title} delay={index * 0.06}>
                <article className="h-full rounded-[2rem] border border-[#f4d4de] bg-white p-6 shadow-sm">
                  <p className="text-sm font-black text-[#ff2e73]">{signal.title}</p>
                  <p className="mt-5 text-lg font-bold leading-8 text-[#17131a]">&quot;{signal.quote}&quot;</p>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#9a7685]">
                    {signal.source}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff2e73]">FAQ</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
              Built to be useful in a sales conversation.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#6f5c66]">
              The copy anticipates the client&apos;s obvious questions: affiliation, factual accuracy,
              branch uncertainty, and what the redesign is meant to improve.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <FAQAccordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <section id="contact" className="py-20">
        <div className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="rounded-[2.5rem] bg-[#17131a] p-8 text-white shadow-2xl shadow-zinc-950/20 lg:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff7ba7]">Contact flow</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                One clear path for urgent care, routine visits, and enquiries.
              </h2>
              <div className="mt-8 grid gap-3">
                {contactCards.map((card) => (
                  <a
                    key={card.label}
                    href={card.href}
                    className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/8 p-4 transition hover:bg-white/14"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl bg-white text-[#ff2e73]">
                      <card.icon size={20} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.2em] text-white/45">
                        {card.label}
                      </span>
                      <span className="mt-1 block text-sm font-bold text-white">{card.value}</span>
                    </span>
                  </a>
                ))}
              </div>
              <a
                href={brand.map}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#ffb8cf]"
              >
                Open map search <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <form className="glass-panel rounded-[2.5rem] p-6 lg:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {["Name", "Phone"].map((label) => (
                  <label key={label} className="space-y-2 text-sm font-bold text-[#574751]">
                    <span>{label}</span>
                    <input
                      className="h-13 w-full rounded-2xl border border-[#f3cbd7] bg-white px-4 outline-none transition focus:border-[#ff2e73] focus:ring-4 focus:ring-pink-200/50"
                      placeholder={label === "Phone" ? "+91" : "Pet parent name"}
                    />
                  </label>
                ))}
              </div>
              <label className="mt-4 block space-y-2 text-sm font-bold text-[#574751]">
                <span>Service needed</span>
                <select className="h-13 w-full rounded-2xl border border-[#f3cbd7] bg-white px-4 outline-none transition focus:border-[#ff2e73] focus:ring-4 focus:ring-pink-200/50">
                  {services.map((service) => (
                    <option key={service.title}>{service.title}</option>
                  ))}
                </select>
              </label>
              <label className="mt-4 block space-y-2 text-sm font-bold text-[#574751]">
                <span>Message</span>
                <textarea
                  className="min-h-32 w-full resize-none rounded-2xl border border-[#f3cbd7] bg-white p-4 outline-none transition focus:border-[#ff2e73] focus:ring-4 focus:ring-pink-200/50"
                  placeholder="Tell the clinic what your pet needs."
                />
              </label>
              <button
                type="button"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ff2e73] px-6 py-4 text-sm font-black text-white shadow-2xl shadow-pink-500/25 transition hover:-translate-y-0.5"
              >
                <CalendarCheck size={18} aria-hidden="true" />
                Request appointment
              </button>
              <div className="mt-5 rounded-[1.5rem] border border-[#f4d4de] bg-white/70 p-4">
                <div className="flex items-center gap-3 text-sm font-bold text-[#17131a]">
                  <MapPin size={18} className="text-[#ff2e73]" aria-hidden="true" />
                  Embedded map placeholder
                </div>
                <p className="mt-2 text-sm leading-6 text-[#6f5c66]">
                  Final build should use the verified Google Business location after NAP cleanup.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-[#f4d4de] bg-white/70 py-10">
        <div className="section-shell flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xl font-black">{brand.fullName}</p>
            <p className="mt-3 text-sm leading-7 text-[#6f5c66]">
              Concept mockup by Pantechsoft. This page is not affiliated with, endorsed by,
              or operated by APC Pets Speciality Clinics & Referral Care.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-black text-[#17131a]">Quick links</p>
              <div className="mt-3 grid gap-2">
                {footerLinks.map((link) => (
                  <a key={link.href} href={link.href} className="text-sm font-semibold text-[#6f5c66] hover:text-[#ff2e73]">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-black text-[#17131a]">Social</p>
              <div className="mt-3 flex gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="grid size-11 place-items-center rounded-full bg-[#fff0f5] text-[#ff2e73] transition hover:bg-[#ff2e73] hover:text-white"
                    aria-label={social.label}
                  >
                    <social.icon size={18} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
