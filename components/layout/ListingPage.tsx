import type { ReactNode } from "react";
import { Container } from "./Container";

interface Props {
  title:    string;
  subtitle: string;
  children: ReactNode;
}

/** Layout of the pages that list posts: /solutions, /tricks, /contests, /blog. */
export function ListingPage({ title, subtitle, children }: Props) {
  return (
    <Container className="py-12">
      <h1 className="font-mono text-3xl md:text-4xl font-semibold tracking-tight mb-2">{title}</h1>
      <p className="text-ink-secondary mb-8">{subtitle}</p>
      {children}
    </Container>
  );
}
