import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Course } from "@/data/site";

export function CourseList({ courses }: { courses: Course[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {courses.map((course, index) => (
        <article
          key={course.slug}
          className="reveal-up flex h-full flex-col rounded-[1.8rem] border border-black/6 bg-white p-8 shadow-[0_18px_55px_rgba(15,23,42,0.06)]"
          style={{ animationDelay: `${index * 120}ms` }}
        >
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.28em] text-neutral-500">
              {course.level}
            </p>
            <h3 className="text-2xl font-semibold tracking-tight text-neutral-950">
              {course.title}
            </h3>
            <p className="text-neutral-600">{course.description}</p>
          </div>
          <div className="mt-6">
            <p className="text-3xl font-semibold tracking-tight text-neutral-950">
              {course.price}
            </p>
          </div>
          <ul className="mt-6 space-y-3 text-sm text-neutral-700">
            {course.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href={`/book?course=${course.slug}`} className="button-primary">
              {course.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
