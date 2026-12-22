import Link from "next/link";

export function SectionHeader({ title, href }: { title: string; href: string }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="font-mono text-xl font-semibold tracking-tight">{title}</h2>
      <Link href={href} className="text-sm text-brand hover:underline underline-offset-4">
        View all →
      </Link>
    </div>
  );
}
