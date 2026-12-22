import type { Platform } from "@/lib/content";
import { Badge } from "./Badge";

export function PlatformBadge({ platform }: { platform: Platform }) {
  return <Badge className="uppercase tracking-wide">{platform}</Badge>;
}
