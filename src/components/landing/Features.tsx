import { 
  BookOpen, 
  Users, 
  Award, 
  BarChart3, 
  Calendar, 
  Shield,
  Zap,
  Globe
} from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: BookOpen,
    title: 'Rich Course Library',
    description: 'Access hundreds of courses across multiple disciplines with interactive content and real-world projects.',
    color: 'text-primary',
    bg: 'bg-primary/10'
  },
  {
    icon: Users,
    title: 'Collaborative Learning',
    description: 'Connect with peers, join study groups, and participate in live discussions with instructors.',
    color: 'text-accent',
    bg: 'bg-accent/10'
  },
  {
    icon: Award,
    title: 'Verified Certifications',
    description: 'Earn industry-recognized certificates upon course completion to boost your career prospects.',
    color: 'text-success',
    bg: 'bg-success/10'
  },
  {
    icon: BarChart3,
    title: 'Progress Analytics',
    description: 'Track your learning journey with detailed analytics, insights, and personalized recommendations.',
    color: 'text-warning',
    bg: 'bg-warning/10'
  },
  {
    icon: Calendar,
    title: 'Attendance Tracking',
    description: 'Monitor attendance for live sessions and ensure consistent participation in your learning path.',
    color: 'text-primary',
    bg: 'bg-primary/10'
  },
  {
    icon: Shield,
    title: 'Role-Based Access',
    description: 'Secure access for students, instructors, and administrators with customized dashboards.',
    color: 'text-destructive',
    bg: 'bg-destructive/10'
  },
  {
    icon: Zap,
    title: 'Interactive Assessments',
    description: 'Test your knowledge with quizzes, practice exercises, and comprehensive evaluations.',
    color: 'text-accent',
    bg: 'bg-accent/10'
  },
  {
    icon: Globe,
    title: 'Learning Pathways',
    description: 'Follow structured learning paths designed by experts to master skills systematically.',
    color: 'text-success',
    bg: 'bg-success/10'
  }
];

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary font-medium mb-4">Features</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to
            <span className="text-gradient"> Learn & Grow</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our platform provides all the tools and features you need for an 
            exceptional learning experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-card border border-border hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
