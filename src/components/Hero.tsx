import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { profile } from '@/data/portfolioData';
import cyberBackground from '@/assets/cyber-operations-background.mp4.asset.json';

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {prefersReducedMotion === false && (
          <video
            aria-hidden="true"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          >
            <source src={cyberBackground.url} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-background/45 to-background/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/55 to-background" />
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 grid-lines opacity-[0.15] [mask-image:radial-gradient(60%_50%_at_50%_0%,black,transparent)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Open to SOC Analyst &amp; Security Engineering roles
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Cybersecurity analyst securing{' '}
              <span className="text-gradient">applications and networks</span>{' '}
              end to end
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <a href="#projects">
                  View Projects <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={profile.resumeUrl} download>
                  <Download className="mr-2 h-4 w-4" /> Download Resume
                </a>
              </Button>
            </div>

            <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" /> {profile.location}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative mx-auto flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-primary/30 via-accent/20 to-primary/10 blur-2xl" />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 rounded-full border border-dashed border-primary/25"
                animate={prefersReducedMotion === false ? { rotate: 360 } : undefined}
                transition={{ duration: 36, ease: 'linear', repeat: Infinity }}
              >
                <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-primary shadow-glow" />
                <span className="absolute bottom-8 right-1 h-1.5 w-1.5 rounded-full bg-accent" />
              </motion.div>
              <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-border/60 bg-card shadow-2xl sm:h-80 sm:w-80 lg:h-96 lg:w-96">
                <img
                  src="/hero-photo.png"
                  alt={`${profile.name} — Cybersecurity Analyst`}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-secondary/90 px-4 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm">
                {profile.name}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4"
        >
          {[
            { k: 'SOC', v: 'Analyst track' },
            { k: '6+', v: 'Security tools used' },
            { k: '7.02', v: 'MCA CGPA' },
            { k: '3', v: 'Certifications' },
          ].map((s) => (
            <div key={s.v} className="bg-card px-5 py-6">
              <dt className="text-2xl font-semibold text-foreground">{s.k}</dt>
              <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
