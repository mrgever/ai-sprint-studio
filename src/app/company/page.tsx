import type { Metadata } from "next";
import { CompanyForm } from "@/components/company-form";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Company Workshops",
  description:
    "Book AI workshops and consulting engagements for your company.",
};

export default function CompanyPage() {
  return (
    <div className="section-shell pb-24">
      <SectionHeading
        eyebrow="For Companies"
        title="Book AI workshops for your company"
        description="Capture team goals, workshop context, and buyer details in one clean inquiry flow."
      />
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-black/6 bg-neutral-950 p-8 text-white shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
          <h2 className="font-serif text-3xl tracking-tight">
            Workshop outcomes
          </h2>
          <ul className="mt-6 space-y-4 text-white/75">
            <li>Team-wide ChatGPT and prompting workflows</li>
            <li>Department-specific automation opportunities</li>
            <li>Internal AI policy and implementation guidance</li>
            <li>Hands-on build sessions for your actual use cases</li>
          </ul>
        </div>
        <div className="rounded-[2rem] border border-black/6 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
          <CompanyForm />
        </div>
      </div>
    </div>
  );
}
