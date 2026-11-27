import type { Tag } from "@/content/types";

export function Tags({ tags }: { tags: Tag[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="chip-row">
      {tags.map((tag) => (
        <li key={tag.label} className={tag.primary ? "chip" : "chip neutral"}>
          {tag.label}
        </li>
      ))}
    </ul>
  );
}
