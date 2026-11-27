import { Fragment } from "react";

const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

/** Renderiza **negrito**, *itálico* e [texto](link) sem usar HTML cru. */
export function RichText({ text, newTabLabel }: { text: string; newTabLabel?: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          const [, label, href] = link;
          if (href.startsWith("#"))
            return (
              <a key={i} href={href}>
                {label}
              </a>
            );
          return (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer">
              {label}
              {newTabLabel && <span className="sr-only"> ({newTabLabel})</span>}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
