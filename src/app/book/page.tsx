import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { SectionHeading } from "@/components/section-heading";
import { courses } from "@/data/site";

export const metadata: Metadata = {
  title: "Book Training",
  description: "Book an AI training session and receive a confirmation email.",
};

type BookPageProps = {
  searchParams: Promise<{
    course?: string;
  }>;
};

export default async function BookPage({ searchParams }: BookPageProps) {
  const params = await searchParams;
  const initialCourse =
    courses.find((course) => course.slug === params.course)?.title ??
    courses[0]?.title ??
    "";

  return (
    <div className="section-shell pb-24">
      <SectionHeading
        eyebrow="Booking"
        title="Reserve your place in the next AI training cohort"
        description="Pick your course, submit your details, and the platform will store the booking and send a confirmation email."
      />
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-black/6 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <BookingForm initialCourse={initialCourse} />
      </div>
    </div>
  );
}
