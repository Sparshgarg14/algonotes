/** Site-wide constants: branding, links and navigation live here only. */
export const siteConfig = {
  name: "AlgoNotes",
  description: "LeetCode & Codeforces solutions, CP tricks, contest logs and blogs.",
  githubUrl: "https://github.com/Sparshgarg14/algonotes",
  navigation: [
    { label: "Solutions", href: "/solutions" },
    { label: "Tricks",    href: "/tricks"    },
    { label: "Contests",  href: "/contests"  },
    { label: "Blog",      href: "/blog"      },
  ],
} as const;
