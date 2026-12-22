import type { ReactNode } from "react";
import { Container } from "./Container";
import { SectionHeader } from "./SectionHeader";

/** One "recent posts" block on the homepage. */
export function HomeSection({ title, href, children }: { title: string; href: string; children: ReactNode }) {
  return (
    <section className="border-b border-line last:border-b-0">
      <Container className="py-12">
        <SectionHeader title={title} href={href} />
        {children}
      </Container>
    </section>
  );
}
