import type { Experience } from "@/content/types";
import { ExternalIcon } from "./Icons";
import { RichText } from "./RichText";
import { Tags } from "./Tags";

export function ExperienceEntry({ item, newTabLabel }: { item: Experience; newTabLabel: string }) {
  return (
    <li className="entry">
      <p className="entry-date range">
        <time dateTime={item.since}>{item.period[0]}</time>
        <br />
        {item.period[1]}
      </p>
      <div className="entry-body">
        <h3 className="entry-title">
          {item.role}
          {item.organizationHref && (
            <a
              className="ext"
              href={item.organizationHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.organization.split(" · ")[0]} (${newTabLabel})`}
            >
              <ExternalIcon />
            </a>
          )}
          {item.badge && <span className="badge">{item.badge}</span>}
        </h3>
        <p className="entry-sub">{item.organization}</p>
        {item.trajectory && <p className="entry-trajectory">{item.trajectory}</p>}
        <p className="entry-desc">
          <RichText text={item.description} newTabLabel={newTabLabel} />
        </p>
        <Tags tags={item.tags} />
      </div>
    </li>
  );
}
