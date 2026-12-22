import { siteConfig } from "@/lib/config/site";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-line text-xs text-ink-muted">
      <Container className="py-6 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono">algonotes</span>
        <span>Built with Next.js · Hosted free on Vercel</span>
        <a href={siteConfig.githubUrl} className="hover:text-brand transition-colors">
          GitHub
        </a>
      </Container>
    </footer>
  );
}
