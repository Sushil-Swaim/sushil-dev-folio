import { GraduationCap, Heart, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Lovely Professional University (LPU)',
      period: '2025 - 2027',
      icon: GraduationCap,
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Utkal University',
      period: '2022 - 2025',
      icon: GraduationCap,
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <p className="text-primary font-semibold mb-2 text-sm uppercase tracking-wider">About Me</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Designing Solutions, Not Just Visuals
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Bio */}
          <div className="space-y-6 animate-fade-in-up">
            <Card className="gradient-card border-border/50 hover:border-primary/50 transition-smooth">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Heart className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">My Journey</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      I am a full-time MCA student at Lovely Professional University with a deep passion 
                      for web development. I enjoy creating dynamic, user-friendly websites that solve 
                      real-world problems and deliver exceptional user experiences.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card border-border/50 hover:border-primary/50 transition-smooth">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Target className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">My Mission</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      My goal is to become a skilled software and web developer, continuously learning 
                      new technologies and frameworks to build innovative solutions that make a difference 
                      in people's lives.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Education */}
          <div className="space-y-6 animate-fade-in-up delay-200">
            <h3 className="text-2xl font-bold mb-6">Education</h3>
            {education.map((edu, index) => (
              <Card 
                key={index} 
                className="gradient-card border-border/50 hover:border-primary/50 transition-smooth group"
              >
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:scale-110 transition-smooth">
                      <edu.icon className="text-primary" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <h4 className="text-lg font-semibold">{edu.degree}</h4>
                        <span className="text-sm text-primary font-medium">{edu.period}</span>
                      </div>
                      <p className="text-muted-foreground">{edu.institution}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <Card className="gradient-card border-border/50 text-center">
                <CardContent className="p-6">
                  <p className="text-3xl font-bold text-primary mb-1">2+</p>
                  <p className="text-sm text-muted-foreground">Years Learning</p>
                </CardContent>
              </Card>
              <Card className="gradient-card border-border/50 text-center">
                <CardContent className="p-6">
                  <p className="text-3xl font-bold text-primary mb-1">5+</p>
                  <p className="text-sm text-muted-foreground">Projects Built</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
