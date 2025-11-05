import { Button } from '@/components/ui/button';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import profileImage from '@/assets/profile.jpg';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 gradient-hero opacity-50" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left animate-fade-in-up">
            <p className="text-primary font-medium mb-4 text-sm sm:text-base">WEB DEVELOPER | MCA STUDENT</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
              Hello, I'm <br />
              <span className="text-primary">Sushil Kumar Swain</span>
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg lg:text-xl mb-8 max-w-2xl mx-auto lg:mx-0">
              A passionate MCA student at Lovely Professional University, specializing in creating dynamic, 
              responsive websites and building modern web solutions.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <Button size="lg" asChild className="group">
                <a href="#portfolio">
                  View My Work
                  <ArrowDown className="ml-2 group-hover:translate-y-1 transition-smooth" size={18} />
                </a>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <a href="#contact">Contact Me</a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-lg transition-smooth"
              >
                <Github size={20} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-lg transition-smooth"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="mailto:sushil@example.com"
                className="p-3 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-lg transition-smooth"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="flex justify-center lg:justify-end animate-scale-in">
            <div className="relative">
              {/* Decorative Ring */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-accent rounded-full opacity-20 blur-2xl animate-glow" />
              
              {/* Image Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/30">
                <img 
                  src={profileImage} 
                  alt="Sushil Kumar Swain" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-20 h-20 border-4 border-accent rounded-full -translate-y-2 translate-x-2" />
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-primary/20 rounded-full translate-y-2 -translate-x-2 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-primary" size={32} />
      </div>
    </section>
  );
};

export default Hero;
