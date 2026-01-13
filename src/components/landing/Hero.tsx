import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Users, BookOpen, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 gradient-hero opacity-5" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Trusted by 50,000+ learners worldwide
            </div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Unlock Your
              <span className="text-gradient"> Learning </span>
              Potential
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Transform your skills with our comprehensive learning platform. 
              Access expert-led courses, track your progress, and earn certifications 
              that matter.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Link to="/register">
                <Button variant="hero" size="xl" className="w-full sm:w-auto">
                  Start Learning Free
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Button variant="heroOutline" size="xl" className="w-full sm:w-auto">
                <Play className="w-5 h-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 justify-center lg:justify-start">
              <div className="text-center">
                <div className="flex items-center gap-2 justify-center">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="font-display text-2xl font-bold text-foreground">50K+</span>
                </div>
                <span className="text-sm text-muted-foreground">Active Students</span>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-2 justify-center">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <span className="font-display text-2xl font-bold text-foreground">200+</span>
                </div>
                <span className="text-sm text-muted-foreground">Courses</span>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-2 justify-center">
                  <Award className="w-5 h-5 text-primary" />
                  <span className="font-display text-2xl font-bold text-foreground">15K+</span>
                </div>
                <span className="text-sm text-muted-foreground">Certifications</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main Card */}
              <div className="bg-card rounded-2xl shadow-elevated p-6 border border-border">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Web Development Mastery</h3>
                    <p className="text-sm text-muted-foreground">12 modules • 48 lessons</p>
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Course Progress</span>
                    <span className="font-medium text-primary">72%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full w-[72%] gradient-primary rounded-full" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-secondary rounded-xl p-3 text-center">
                    <span className="block font-display font-bold text-foreground">24</span>
                    <span className="text-xs text-muted-foreground">Completed</span>
                  </div>
                  <div className="bg-secondary rounded-xl p-3 text-center">
                    <span className="block font-display font-bold text-foreground">8</span>
                    <span className="text-xs text-muted-foreground">In Progress</span>
                  </div>
                  <div className="bg-secondary rounded-xl p-3 text-center">
                    <span className="block font-display font-bold text-foreground">16</span>
                    <span className="text-xs text-muted-foreground">Remaining</span>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-8 -right-8 bg-card rounded-xl shadow-card p-4 border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">Certificate Earned!</p>
                    <p className="text-xs text-muted-foreground">React Development</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-8 bg-card rounded-xl shadow-card p-4 border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">Live Session</p>
                    <p className="text-xs text-muted-foreground">23 students online</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
