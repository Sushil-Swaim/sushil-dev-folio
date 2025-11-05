import { Layout, Smartphone, Code2, Palette } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      icon: Layout,
      title: 'Web Design',
      description: 'Creating responsive, user-friendly websites with clean interfaces and strong visual impact.',
    },
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Building dynamic web applications using modern technologies and best practices.',
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Ensuring seamless user experience across all devices and screen sizes.',
    },
    {
      icon: Palette,
      title: 'UI/UX Focus',
      description: 'Designing intuitive interfaces that prioritize user experience and accessibility.',
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <p className="text-primary font-semibold mb-2 text-sm uppercase tracking-wider">What I Do</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Services & Expertise
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="gradient-card border-border/50 hover:border-primary/50 transition-smooth group animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4 inline-flex p-4 bg-primary/10 rounded-xl group-hover:scale-110 group-hover:bg-primary/20 transition-smooth">
                  <service.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
