import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-black/6 bg-white/80">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <p className="font-semibold text-neutral-900">AI Sprint Studio</p>
          <p>Practical AI training for individuals and companies.</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <Link href="/courses">Courses</Link>
          <Link href="/book">Book</Link>
          <Link href="/company">Company</Link>
          <Link href="/admin">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
