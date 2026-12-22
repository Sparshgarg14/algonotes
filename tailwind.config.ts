import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

/** Colour from a CSS variable in globals.css, with support for opacity (`bg-brand/10`). */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;
const solid = (name: string) => `rgb(var(--${name}))`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        canvas:  token("canvas"),
        surface: token("surface"),
        raised:  token("raised"),
        line:    token("line"),
        brand:   token("brand"),
        warn:    token("warn"),
        danger:  token("danger"),
        ink: {
          primary:   token("ink-primary"),
          secondary: token("ink-secondary"),
          muted:     token("ink-muted"),
        },
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body":          solid("ink-secondary"),
            "--tw-prose-headings":      solid("ink-primary"),
            "--tw-prose-bold":          solid("ink-primary"),
            "--tw-prose-links":         solid("brand"),
            "--tw-prose-bullets":       solid("brand"),
            "--tw-prose-counters":      solid("brand"),
            "--tw-prose-quotes":        solid("ink-secondary"),
            "--tw-prose-quote-borders": solid("brand"),
            "--tw-prose-code":          solid("brand"),
            "--tw-prose-hr":            solid("line"),
            "--tw-prose-th-borders":    solid("line"),
            "--tw-prose-td-borders":    solid("line"),
            code: {
              backgroundColor: solid("raised"),
              padding: "2px 6px",
              borderRadius: "4px",
              fontWeight: "400",
            },
            "code::before": { content: '""' },
            "code::after":  { content: '""' },
          },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
