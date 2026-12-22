"use client";

import { useRouter } from "next/navigation";
import clsx from "clsx";
import type { SolutionFilter } from "@/lib/content";

interface FilterGroupProps {
  label:    string;
  options:  string[];
  selected?: string;
  prefix?:  string;
  onToggle: (option: string) => void;
}

function FilterGroup({ label, options, selected, prefix = "", onToggle }: FilterGroupProps) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onToggle(option)}
          aria-pressed={selected === option}
          className={clsx(
            "text-xs px-3 py-1 rounded-full border font-mono transition-colors",
            selected === option
              ? "border-brand bg-brand text-canvas"
              : "border-line text-ink-secondary hover:border-brand/50 hover:text-brand",
          )}
        >
          {prefix}{option}
        </button>
      ))}
    </div>
  );
}

interface Props {
  tags:         string[];
  platforms:    string[];
  difficulties: string[];
  active:       SolutionFilter;
}

/** Filters kept in the URL query string, so a filtered list can be shared as a link. */
export function SolutionFilterBar({ tags, platforms, difficulties, active }: Props) {
  const router = useRouter();

  const toggle = (key: keyof SolutionFilter) => (value: string) => {
    const params = new URLSearchParams(window.location.search);
    if (params.get(key) === value) params.delete(key);
    else params.set(key, value);
    router.push(`?${params.toString()}`);
  };

  const hasActiveFilter = Boolean(active.tag || active.platform || active.difficulty);

  return (
    <div className="space-y-3 mb-8">
      <FilterGroup label="Platform"   options={platforms}    selected={active.platform}   onToggle={toggle("platform")} />
      <FilterGroup label="Difficulty" options={difficulties} selected={active.difficulty} onToggle={toggle("difficulty")} />
      <FilterGroup label="Tag"        options={tags}         selected={active.tag}        onToggle={toggle("tag")} prefix="#" />

      {hasActiveFilter && (
        <button onClick={() => router.push("?")} className="text-xs text-ink-muted hover:text-brand transition-colors">
          ✕ clear filters
        </button>
      )}
    </div>
  );
}
