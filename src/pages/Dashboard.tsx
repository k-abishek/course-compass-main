import { DashboardLayout } from '@/layouts/DashboardLayout';
import { 
  BookOpen, 
  Clock, 
  Award, 
  TrendingUp, 
  Play,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Enrolled Courses', value: '12', icon: BookOpen, color: 'text-primary', bg: 'bg-primary/10' },
  { label: 'Hours Learned', value: '48', icon: Clock, color: 'text-accent', bg: 'bg-accent/10' },
  { label: 'Certificates', value: '5', icon: Award, color: 'text-success', bg: 'bg-success/10' },
  { label: 'Completion Rate', value: '78%', icon: TrendingUp, color: 'text-warning', bg: 'bg-warning/10' },
];

const continueLearning = [
  {
    id: 1,
    title: 'React Fundamentals',
    instructor: 'Sarah Johnson',
    progress: 65,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
    nextLesson: 'Component Lifecycle'
  },
  {
    id: 2,
    title: 'TypeScript Mastery',
    instructor: 'Michael Chen',
    progress: 42,
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=225&fit=crop',
    nextLesson: 'Advanced Types'
  },
  {
    id: 3,
    title: 'Node.js Backend',
    instructor: 'Emily Davis',
    progress: 28,
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=225&fit=crop',
    nextLesson: 'REST API Design'
  },
];

const upcomingDeadlines = [
  { title: 'React Quiz', course: 'React Fundamentals', dueDate: 'Tomorrow', type: 'quiz' },
  { title: 'TypeScript Project', course: 'TypeScript Mastery', dueDate: 'In 3 days', type: 'project' },
  { title: 'Node.js Assessment', course: 'Node.js Backend', dueDate: 'In 1 week', type: 'assessment' },
];

export const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Welcome back, John! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Track your progress and continue learning
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-card rounded-xl border border-border p-5"
            >
              <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Continue Learning */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Continue Learning
              </h2>
              <Link to="/courses">
                <Button variant="ghost" size="sm">
                  View All
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            <div className="space-y-4">
              {continueLearning.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-card transition-shadow"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="sm:w-48 h-32 sm:h-auto">
                      <img 
                        src={course.thumbnail} 
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-4 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">by {course.instructor}</p>
                        <p className="text-sm text-primary">Next: {course.nextLesson}</p>
                      </div>
                      <div className="mt-4 flex items-center gap-4">
                        <div className="flex-1">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="font-medium text-foreground">{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-2" />
                        </div>
                        <Button size="sm" variant="hero">
                          <Play className="w-4 h-4" />
                          Resume
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Upcoming Deadlines
            </h2>
            <div className="bg-card rounded-xl border border-border p-4 space-y-4">
              {upcomingDeadlines.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    item.type === 'quiz' ? 'bg-primary' : 
                    item.type === 'project' ? 'bg-accent' : 'bg-warning'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{item.title}</p>
                    <p className="text-sm text-muted-foreground truncate">{item.course}</p>
                    <p className="text-xs text-primary font-medium mt-1">{item.dueDate}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-card rounded-xl border border-border p-4">
              <h3 className="font-medium text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link to="/courses">
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Browse Courses
                  </Button>
                </Link>
                <Link to="/certificates">
                  <Button variant="outline" className="w-full justify-start">
                    <Award className="w-4 h-4 mr-2" />
                    View Certificates
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
