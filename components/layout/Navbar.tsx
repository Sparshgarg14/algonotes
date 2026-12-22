"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { siteConfig } from "@/lib/config/site";
import { Container } from "./Container";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 py-2.5">
        <Link href="/" className="font-mono text-lg font-semibold py-1">
          algo<span className="text-brand">notes</span>
        </Link>

        <nav aria-label="Main">
          <ul className="flex items-center gap-1 -mx-2.5 sm:mx-0">
            {siteConfig.navigation.map(({ label, href }) => {
              const isActive = pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={clsx(
                      "block px-2.5 sm:px-3 py-1.5 rounded-md text-sm transition-colors",
                      isActive
                        ? "text-brand bg-brand/10"
                        : "text-ink-secondary hover:text-ink-primary hover:bg-raised",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
