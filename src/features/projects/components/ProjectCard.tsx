import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github, Lock } from "lucide-react";
import type { ProjectItem } from "@/types";
import { Card } from "@/components/ui/Card/Card";
import { Tag } from "@/components/ui/Tag/Tag";
import { Badge } from "@/components/common/Badge/Badge";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card variant="project" hoverable>
      <Link
        href={`/projects/${project.slug}`}
        className="project-card__media block"
        aria-label={`View details for ${project.title}`}
      >
        <Image
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="project-card__img"
        />
        <Badge className="project-card__category">{project.category}</Badge>
      </Link>

      <div className="project-card__body">
        <div className="space-y-2">
          <h3>
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="body-sm">{project.description}</p>
        </div>

        <div className="project-card__contribution">
          <p className="project-card__contribution-label">My Contribution</p>
          <p className="body-sm">{project.contribution}</p>
        </div>

        <div className="project-card__tags">
          {project.technologies.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        <div className="project-card__actions">
          <Link
            href={`/projects/${project.slug}`}
            className="project-card__link project-card__link--primary"
          >
            <span>Project Details</span>
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </Link>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
            >
              <span>Live Site</span>
              <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          ) : null}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
            >
              <span>GitHub</span>
              <Github size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          ) : project.repoNote ? (
            <span className="project-card__repo-note">
              <Lock size={13} strokeWidth={2} aria-hidden="true" />
              <span>{project.repoNote}</span>
            </span>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
