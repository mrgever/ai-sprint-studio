import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Sparkles } from "lucide-react";
import { CourseList } from "@/components/course-list";
import { SectionHeading } from "@/components/section-heading";
import {
  coreOutcomes,
  courses,
  pricingPlans,
  testimonials,
} from "@/data/site";

export default function Home() {
  return (
    <div className="pb-24">
      <section className="hero-shell">
        <div className="mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-20">
          <div className="flex flex-col justify-between">
            <div className="space-y-8 reveal-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2 text-sm text-neutral-600 backdrop-blur">
                <Sparkles className="h-4 w-4 text-[var(--color-accent)]" />
                Cohort-based AI training for individuals and companies
              </div>
              <div className="space-y-6">
                <p className="font-serif text-lg uppercase tracking-[0.28em] text-neutral-500">
                  AI Sprint Studio
                </p>
                <h1 className="max-w-3xl font-serif text-5xl leading-none tracking-tight text-balance md:text-7xl">
                  Learn AI. Build faster. Earn more.
                </h1>
                <p className="max-w-xl text-lg leading-8 text-neutral-600 md:text-xl">
                  Practical training in ChatGPT, AI workflows, automation, and
                  AI-assisted coding. Built for operators, founders, and teams
                  that need outcomes, not theory.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/book" className="button-primary">
                  Book Your Seat
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/company" className="button-secondary">
                  <Building2 className="h-4 w-4" />
                  Book a Team Workshop
                </Link>
              </div>
            </div>
            <div className="grid gap-4 pt-10 sm:grid-cols-3">
              {[
                "Live workshops",
                "Hands-on playbooks",
                "Real business workflows",
              ].map((item, index) => (
                <div
                  key={item}
                  className="reveal-up rounded-3xl border border-black/6 bg-white/80 p-5 text-sm text-neutral-700 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-end">
            <div className="relative w-full overflow-hidden rounded-[2rem] border border-black/6 bg-[linear-gradient(180deg,#ffffff_0%,#effff8_100%)] p-8 shadow-[0_30px_80px_rgba(15,23,42,0.08)]">
              <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,rgba(15,211,165,0.18),transparent_60%)]" />
              <div className="relative space-y-8">
                <div className="space-y-3">
                  <p className="text-sm uppercase tracking-[0.28em] text-neutral-500">
                    What You Will Learn
                  </p>
                  <p className="max-w-md text-3xl font-semibold tracking-tight text-neutral-950">
                    Move from prompts to repeatable AI systems.
                  </p>
                </div>
                <div className="space-y-4">
                  {coreOutcomes.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 border-t border-black/6 pt-4"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-[var(--color-accent)]" />
                      <p className="text-neutral-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <SectionHeading
          eyebrow="Programs"
          title="Choose the fastest path into applied AI"
          description="Short, focused learning tracks with clear outcomes and direct calls to action."
        />
        <CourseList courses={courses} />
      </section>

      <section className="section-shell">
        <SectionHeading
          eyebrow="Proof"
          title="Mock testimonials for the production starter"
          description="These are seeded examples so the UI ships complete. Replace them from one file when you are ready."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className="reveal-up rounded-[1.75rem] border border-black/6 bg-white p-8 shadow-[0_16px_50px_rgba(15,23,42,0.06)]"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <p className="text-lg leading-8 text-neutral-700">
                “{testimonial.quote}”
              </p>
              <div className="mt-6 border-t border-black/6 pt-4">
                <p className="font-semibold text-neutral-950">
                  {testimonial.name}
                </p>
                <p className="text-sm text-neutral-500">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple offers for solo learners and company teams"
          description="Transparent offer framing with clear conversion paths."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <article
              key={plan.name}
              className="reveal-up flex flex-col rounded-[1.9rem] border border-black/6 bg-white p-8 shadow-[0_16px_50px_rgba(15,23,42,0.06)]"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-semibold text-neutral-950">
                    {plan.name}
                  </h3>
                  {plan.highlight ? (
                    <span className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-strong)]">
                      Popular
                    </span>
                  ) : null}
                </div>
                <p className="text-4xl font-semibold tracking-tight text-neutral-950">
                  {plan.price}
                </p>
                <p className="text-neutral-600">{plan.description}</p>
              </div>
              <ul className="mt-8 space-y-3 text-sm text-neutral-700">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-[var(--color-accent)]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href={plan.href}
                  className={plan.highlight ? "button-primary" : "button-secondary"}
                >
                  {plan.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 pt-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-[2.2rem] border border-black/6 bg-neutral-950 px-8 py-12 text-white shadow-[0_30px_90px_rgba(15,23,42,0.16)] md:flex-row md:items-end md:justify-between md:px-12">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm uppercase tracking-[0.28em] text-white/55">
              Final Call To Action
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-balance md:text-5xl">
              Start with a course. Expand into a workshop. Build an AI edge that
              compounds.
            </h2>
            <p className="text-lg leading-8 text-white/70">
              Use the booking form for individual training, or send your team
              inquiry for a custom workshop.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/book" className="button-primary button-primary-dark">
              Book training
            </Link>
            <Link href="/company" className="button-secondary button-secondary-dark">
              Talk to sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
