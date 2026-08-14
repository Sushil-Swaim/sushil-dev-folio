import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/portfolioData';

const Footer = () => (
  <footer className="border-t border-border py-10">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
      </p>
      <div className="flex items-center gap-4">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground transition-smooth hover:text-primary">
          <Github className="h-4 w-4" />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground transition-smooth hover:text-primary">
          <Linkedin className="h-4 w-4" />
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email" className="text-muted-foreground transition-smooth hover:text-primary">
          <Mail className="h-4 w-4" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
