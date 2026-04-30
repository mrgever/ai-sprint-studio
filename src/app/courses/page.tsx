import type { Metadata } from "next";
import { CourseList } from "@/components/course-list";
import { SectionHeading } from "@/components/section-heading";
import { courses } from "@/data/site";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Browse AI training courses covering ChatGPT, vibe coding, and automation workflows.",
};

export default function CoursesPage() {
  return (
    <div className="section-shell pb-24">
      <SectionHeading
        eyebrow="Courses"
        title="Applied AI training built around real work"
        description="Three practical offers designed for people who want fast momentum and measurable skill lift."
      />
      <CourseList courses={courses} />
    </div>
  );
}
