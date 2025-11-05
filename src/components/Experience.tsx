import { Briefcase, Code2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Experience = () => {
  const experiences = [
    {
      role: 'Web Developer Intern',
      company: 'Raj Technical Services',
      period: '2024',
      description: 'Contributed to web projects, enhancing functionality and user interface. Collaborated with the team to deliver high-quality, responsive web solutions.',
      icon: Briefcase,
      color: 'primary',
    },
    {
      role: 'Freelance Web Developer',
      company: 'Self-Employed',
      period: '2023 - Present',
      description: 'Provided custom web solutions to small startups, focusing on responsive design and smooth user experience. Built and deployed multiple client projects.',
      icon: Code2,
      color: 'accent',
    },
  ];

  return (
    <section id="experience" className="py-20 lg:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <p className="text-primary font-semibold mb-2 text-sm uppercase tracking-wider">My Journey</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className="relative animate-fade-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Timeline Line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-6 top-20 w-0.5 h-full bg-border hidden sm:block" />
              )}

              <Card className="gradient-card border-border/50 hover:border-primary/50 transition-smooth group">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row gap-6">
                    {/* Icon */}
                    <div className={`p-4 bg-${exp.color}/10 rounded-xl group-hover:scale-110 transition-smooth self-start`}>
                      <exp.icon className={`text-${exp.color}`} size={32} />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                          <p className="text-muted-foreground">{exp.company}</p>
                        </div>
                        <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full self-start">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
