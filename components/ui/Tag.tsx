import { Badge } from "./Badge";

export function Tag({ tag }: { tag: string }) {
  return <Badge>#{tag}</Badge>;
}

export function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => <Tag key={tag} tag={tag} />)}
    </div>
  );
}
