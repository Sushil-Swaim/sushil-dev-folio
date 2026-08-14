import { motion } from 'framer-motion';
import { Bug, ShieldCheck, Siren, Code2 } from 'lucide-react';
import SectionHeading from './SectionHeading';

const areas = [
  {
    icon: ShieldCheck,
    title: 'Network Security',
    body: 'Host discovery, port and service enumeration, packet analysis and hardening of TCP/IP, DNS and HTTP/HTTPS surfaces.',
  },
  {
    icon: Bug,
    title: 'Vulnerability Assessment',
    body: 'Scanning with Nmap, Nessus and OpenVAS, validating findings and reporting prioritized, fixable risks.',
  },
  {
    icon: Siren,
    title: 'SOC & Incident Response',
    body: 'Log analysis, alert triage and structured incident handling built on SOC fundamentals and threat detection basics.',
  },
  {
    icon: Code2,
    title: 'Secure Development',
    body: 'Full-stack background applied to authentication, input validation and safe database access in real applications.',
  },
];

const Focus = () => (
  <section id="focus" className="py-24">
    <div className="mx-auto max-w-6xl px-5">
      <SectionHeading
        eyebrow="Focus"
        title="Security first, engineering second"
        description="My goal is a cybersecurity role where I can defend systems I also know how to build."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {areas.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="rounded-xl border border-border gradient-card p-6 transition-smooth hover:border-primary/40"
          >
            <span className="inline-flex rounded-lg border border-border bg-secondary/60 p-2.5">
              <a.icon className="h-5 w-5 text-primary" />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Focus;
