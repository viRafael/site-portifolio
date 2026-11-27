import type { Project } from "@/content/types";
import { ExternalIcon } from "./Icons";
import { RichText } from "./RichText";
import { Tags } from "./Tags";

type Labels = { newTab: string; privateProject: string; viewSource: string };

export function ProjectCard({ project, labels }: { project: Project; labels: Labels }) {
  return (
    <li className={project.featured ? "entry featured" : "entry"}>
      <p className="entry-date">
        <time dateTime={project.year}>{project.year}</time>
      </p>
      <div className="entry-body">
        <h3 className="entry-title">
          {project.href ? (
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="title-link">
              {project.name}
              <ExternalIcon />
              <span className="sr-only">
                {" "}
                ({labels.viewSource}, {labels.newTab})
              </span>
            </a>
          ) : (
            project.name
          )}
          {project.badge && <span className="badge">{project.badge}</span>}
          {project.private && <span className="chip neutral">{labels.privateProject}</span>}
        </h3>
        <p className="entry-desc">
          <RichText text={project.description} />
        </p>
        <Tags tags={project.tags} />
      </div>
    </li>
  );
}
