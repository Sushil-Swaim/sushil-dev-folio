import { motion } from 'framer-motion';

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

const SectionHeading = ({ eyebrow, title, description }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.5 }}
    className="mb-12 max-w-2xl"
  >
    <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
    <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    {description && <p className="mt-3 text-muted-foreground">{description}</p>}
  </motion.div>
);

export default SectionHeading;
