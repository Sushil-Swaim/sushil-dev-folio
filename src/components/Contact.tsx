import { useState } from 'react';
import { z } from 'zod';
import { toast } from 'sonner';
import { Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { profile } from '@/data/portfolioData';

const schema = z.object({
  name: z.string().trim().nonempty({ message: 'Name is required' }).max(100, { message: 'Name must be under 100 characters' }),
  email: z.string().trim().email({ message: 'Enter a valid email' }).max(255, { message: 'Email must be under 255 characters' }),
  message: z.string().trim().nonempty({ message: 'Message is required' }).max(1000, { message: 'Message must be under 1000 characters' }),
});

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Errors = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof Errors;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSending(true);
    const { name, email, message } = result.data;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Portfolio enquiry from ${name}`,
    )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
    setSending(false);
    toast.success('Opening your email client…');
    setForm({ name: '', email: '', message: '' });
  };

  const channels = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: Linkedin, label: 'linkedin.com/in/sushil-swain', href: profile.linkedin },
    { icon: Github, label: 'github.com/Sushil-Swain', href: profile.github },
  ];

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Actively looking for cybersecurity roles — SOC analyst, security engineering and VAPT internships."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-3">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-border gradient-card p-4 transition-smooth hover:border-primary/40"
              >
                <span className="rounded-lg border border-border bg-secondary/60 p-2">
                  <c.icon className="h-4 w-4 text-primary" />
                </span>
                <span className="text-sm text-muted-foreground">{c.label}</span>
              </a>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-border gradient-card p-6"
          >
            <div>
              <Input
                placeholder="Your name"
                value={form.name}
                maxLength={100}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
            </div>
            <div>
              <Input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                maxLength={255}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
            </div>
            <div>
              <Textarea
                rows={6}
                placeholder="Tell me about the role or project…"
                value={form.message}
                maxLength={1000}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
            </div>
            <Button type="submit" className="w-full" disabled={sending}>
              <Send className="mr-2 h-4 w-4" /> Send message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
