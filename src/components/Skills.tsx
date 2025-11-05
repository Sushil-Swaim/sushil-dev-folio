import { Card, CardContent } from '@/components/ui/card';

const Skills = () => {
  const skills = [
    { name: 'HTML5', level: 90, color: 'primary' },
    { name: 'CSS3', level: 85, color: 'primary' },
    { name: 'JavaScript', level: 80, color: 'primary' },
    { name: 'React', level: 75, color: 'accent' },
    { name: 'Node.js', level: 70, color: 'accent' },
    { name: 'MongoDB', level: 65, color: 'accent' },
    { name: 'C++', level: 75, color: 'primary' },
    { name: 'Java', level: 70, color: 'primary' },
  ];

  return (
    <section id="skills" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <p className="text-primary font-semibold mb-2 text-sm uppercase tracking-wider">What I Know</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto" />
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="gradient-card border-border/50">
            <CardContent className="p-6 sm:p-8 lg:p-12">
              <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
                {skills.map((skill, index) => (
                  <div 
                    key={index} 
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${
                          skill.color === 'primary' 
                            ? 'from-primary to-primary/70' 
                            : 'from-accent to-accent/70'
                        } rounded-full transition-all duration-1000 ease-out`}
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${index * 100}ms`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Skills Tags */}
              <div className="mt-12 pt-8 border-t border-border">
                <p className="text-sm font-semibold text-muted-foreground mb-4">Also Familiar With:</p>
                <div className="flex flex-wrap gap-3">
                  {['Git', 'GitHub', 'Responsive Design', 'REST APIs', 'Tailwind CSS', 'TypeScript'].map((tag, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-secondary hover:bg-primary/10 text-sm font-medium rounded-full transition-smooth cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;
