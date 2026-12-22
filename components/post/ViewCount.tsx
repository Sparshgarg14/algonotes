"use client";

import { useEffect, useState } from "react";

type State = { status: "loading" } | { status: "error" } | { status: "ready"; count: number };

function getLabel(state: State): string {
  switch (state.status) {
    case "loading": return "Loading read count…";
    case "error":   return "Unable to load read count";
    case "ready":   return `${state.count.toLocaleString()} read${state.count === 1 ? "" : "s"} so far`;
  }
}

/** Records one read of the post, then shows the total. */
export function ViewCount({ slug }: { slug: string }) {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    async function recordView() {
      try {
        const response = await fetch(`/api/views?slug=${encodeURIComponent(slug)}`, { method: "POST" });
        if (!response.ok) throw new Error("Unable to update view count");
        const { count } = await response.json();
        setState({ status: "ready", count });
      } catch (error) {
        console.error(error);
        setState({ status: "error" });
      }
    }

    recordView();
  }, [slug]);

  return <span>{getLabel(state)}</span>;
}
