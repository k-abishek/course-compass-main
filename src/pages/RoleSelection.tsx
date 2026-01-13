import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BookOpen, GraduationCap, Users, Shield, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const roles = [
  {
    title: 'Student',
    description: 'Access courses, track progress, earn certificates, and enhance your skills.',
    icon: GraduationCap,
    color: 'text-primary',
    bg: 'bg-primary/10',
    link: '/login',
    features: ['Browse 500+ courses', 'Track your progress', 'Earn certificates', 'Join study groups']
  },
  {
    title: 'Instructor',
    description: 'Create courses, manage students, track attendance, and share your knowledge.',
    icon: Users,
    color: 'text-accent',
    bg: 'bg-accent/10',
    link: '/instructor-login',
    features: ['Create unlimited courses', 'Manage students', 'Track attendance', 'Issue certificates']
  },
  {
    title: 'Administrator',
    description: 'Oversee the platform, manage users, and access comprehensive analytics.',
    icon: Shield,
    color: 'text-warning',
    bg: 'bg-warning/10',
    link: '/admin-login',
    features: ['User management', 'Platform analytics', 'Content moderation', 'System configuration']
  }
];

export const RoleSelection = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Link to="/" className="flex items-center gap-2 w-fit">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">LearnHub</span>
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-5xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Choose Your Role
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Select how you'd like to use LearnHub. Each role provides a tailored experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {roles.map((role, index) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={role.link}>
                  <div className="bg-card rounded-2xl border border-border p-6 h-full hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 group">
                    <div className={`w-14 h-14 rounded-xl ${role.bg} flex items-center justify-center mb-6`}>
                      <role.icon className={`w-7 h-7 ${role.color}`} />
                    </div>
                    
                    <h3 className="font-display text-xl font-bold text-foreground mb-2">
                      {role.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {role.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {role.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className={`w-1.5 h-1.5 rounded-full ${role.bg.replace('/10', '')}`} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      Continue as {role.title}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center mt-8"
          >
            <p className="text-muted-foreground">
              New to LearnHub?{' '}
              <Link to="/register" className="text-primary font-medium hover:underline">
                Create an account
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
