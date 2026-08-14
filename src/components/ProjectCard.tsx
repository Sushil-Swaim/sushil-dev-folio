import { motion } from 'framer-motion';
import { ExternalLink, Github, Terminal } from 'lucide-react';

export interface Project {
  title: string;
  category: string;
  period: string;
  description: string;
  tags: string[];
  repo?: string;
  live?: string;
}

const ProjectCard = ({ project, index = 0 }: { project: Project; index?: number }) => (
  <motion.article
    layout
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.45, delay: index * 0.06 }}
    className="group flex flex-col overflow-hidden rounded-xl border border-border gradient-card transition-smooth hover:border-primary/40"
  >
    <div className="relative flex h-40 items-center justify-center overflow-hidden border-b border-border bg-secondary/40">
      <div className="absolute inset-0 grid-lines opacity-20" />
      <Terminal className="relative h-10 w-10 text-primary transition-smooth group-hover:scale-110" />
      <span className="absolute right-3 top-3 rounded-md border border-border bg-background/70 px-2 py-0.5 text-xs text-muted-foreground">
        {project.category}
      </span>
    </div>

    <div className="flex flex-1 flex-col p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <span className="text-xs text-muted-foreground">{project.period}</span>
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-primary/25 bg-primary/10 px-2 py-0.5 text-xs text-primary"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-sm">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-foreground transition-smooth hover:text-primary"
          >
            <ExternalLink className="h-4 w-4" /> Live
          </a>
        )}
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-foreground transition-smooth hover:text-primary"
          >
            <Github className="h-4 w-4" /> Source
          </a>
        )}
      </div>
    </div>
  </motion.article>
);

export default ProjectCard;
