import { FolderGit2 } from "lucide-react";
import { CLIENT_WORK_ITEMS, PROJECT_ITEMS } from "@/data/projects";
import { Section } from "@/components/ui/Section/Section";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { ClientWorkCard } from "@/features/projects/components/ClientWorkCard";
import "./projects.css";

export function Projects() {
  return (
    <Section id="projects" ariaLabelledBy="projects-heading">
      <SectionHeading
        id="projects-heading"
        badge="Featured Projects"
        badgeIcon={<FolderGit2 size={15} strokeWidth={2.2} />}
        title="Production & Portfolio Projects"
        subtitle="Real web applications and responsive websites built with Next.js, React.js, TypeScript, Tailwind CSS, Bootstrap, and REST APIs. Open any project for implementation details."
      />

      <div className="grid-3">
        {PROJECT_ITEMS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="client-work-block">
        <div className="client-work-header">
          <h3 className="heading-md">Additional Verified Client Websites</h3>
          <p className="body-md">
            Live business, corporate, recruitment, and hospitality websites associated with my professional web development work.
          </p>
        </div>

        <div className="grid-3">
          {CLIENT_WORK_ITEMS.map((item) => (
            <ClientWorkCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </Section>
  );
}
