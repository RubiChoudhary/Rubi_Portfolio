import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github, Lock } from "lucide-react";
import { PROJECT_ITEMS } from "@/data/projects";
import { Container } from "@/components/layout/Container/Container";
import { Badge } from "@/components/common/Badge/Badge";
import { Button } from "@/components/common/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { Tag } from "@/components/ui/Tag/Tag";
import "@/features/projects/project-detail.css";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECT_ITEMS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECT_ITEMS.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found | Rubi Choudhary" };
  }

  return {
    title: `${project.title} — Case Study | Rubi Choudhary`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECT_ITEMS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="project-detail">
      <Container>
        <Link href="/#projects" className="project-detail__back">
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          <span>Back to All Projects</span>
        </Link>

        <header className="project-detail__hero">
          <Badge>{project.category}</Badge>
          <h1 className="heading-xl">{project.title}</h1>
          <p className="body-lg">{project.overview}</p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>

          <div className="project-detail__actions">
            {project.liveUrl ? (
              <Button
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <span>Visit Live Website</span>
                <ExternalLink size={16} strokeWidth={2} aria-hidden="true" />
              </Button>
            ) : null}

            {project.githubUrl ? (
              <Button
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
              >
                <span>View Source Code</span>
                <Github size={16} strokeWidth={2} aria-hidden="true" />
              </Button>
            ) : project.repoNote ? (
              <Tag>
                <Lock size={13} strokeWidth={2} aria-hidden="true" />
                <span>{project.repoNote}</span>
              </Tag>
            ) : null}
          </div>
        </header>

        <div className="project-detail__screenshot">
          <Image
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            fill
            priority
            sizes="(max-width: 1220px) 100vw, 1180px"
            className="project-detail__screenshot-img"
          />
        </div>

        <div className="project-detail__grid">
          <Card className="space-y-3">
            <h2>Problem &amp; Requirement</h2>
            <p className="body-md">{project.problem}</p>
          </Card>

          <Card className="space-y-3">
            <h2>Project Objective</h2>
            <p className="body-md">{project.objective}</p>
          </Card>

          <Card className="project-detail__full space-y-3">
            <h2>My Contribution</h2>
            <p className="body-md">{project.contribution}</p>
          </Card>

          <Card className="project-detail__full space-y-4">
            <h2>Implemented Functionality</h2>
            <ul className="project-detail__list">
              {project.implementedFunctionality.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Card>

          {project.challengesAndSolutions &&
          project.challengesAndSolutions.length > 0 ? (
            <Card className="project-detail__full space-y-4">
              <h2>Challenges &amp; Solutions</h2>
              <div className="space-y-3">
                {project.challengesAndSolutions.map((entry, idx) => (
                  <div key={idx} className="project-detail__challenge">
                    <p className="body-sm font-semibold">
                      Challenge: {entry.challenge}
                    </p>
                    <p className="body-sm">Solution: {entry.solution}</p>
                  </div>
                ))}
              </div>
            </Card>
          ) : null}
        </div>
      </Container>
    </article>
  );
}
