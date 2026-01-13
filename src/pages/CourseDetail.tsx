import { useParams, Link } from 'react-router-dom';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { 
  Play, 
  Clock, 
  Users, 
  Star, 
  CheckCircle2,
  Lock,
  ChevronRight,
  Award,
  BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';

const courseData = {
  id: 1,
  title: 'React Fundamentals',
  description: 'Master React from the ground up. Learn component-based architecture, hooks, state management, and build real-world applications.',
  instructor: {
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    bio: 'Senior Software Engineer at Tech Corp with 10+ years of experience in web development.'
  },
  thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
  duration: '12 hours',
  students: 2450,
  rating: 4.8,
  reviews: 342,
  progress: 65,
  enrolled: true,
  modules: [
    {
      id: 1,
      title: 'Getting Started with React',
      lessons: [
        { id: 1, title: 'Introduction to React', duration: '15 min', completed: true },
        { id: 2, title: 'Setting Up Your Environment', duration: '20 min', completed: true },
        { id: 3, title: 'Your First Component', duration: '25 min', completed: true },
      ]
    },
    {
      id: 2,
      title: 'React Fundamentals',
      lessons: [
        { id: 4, title: 'JSX Deep Dive', duration: '30 min', completed: true },
        { id: 5, title: 'Props and State', duration: '35 min', completed: true },
        { id: 6, title: 'Event Handling', duration: '25 min', completed: false },
      ]
    },
    {
      id: 3,
      title: 'Hooks in Depth',
      lessons: [
        { id: 7, title: 'useState and useEffect', duration: '40 min', completed: false },
        { id: 8, title: 'useContext and useReducer', duration: '45 min', completed: false },
        { id: 9, title: 'Custom Hooks', duration: '35 min', completed: false },
      ]
    },
    {
      id: 4,
      title: 'Building Real Applications',
      lessons: [
        { id: 10, title: 'Project Setup', duration: '20 min', completed: false, locked: true },
        { id: 11, title: 'Building the UI', duration: '50 min', completed: false, locked: true },
        { id: 12, title: 'Final Project', duration: '60 min', completed: false, locked: true },
      ]
    },
  ]
};

export const CourseDetail = () => {
  const { id } = useParams();
  const course = courseData; // In real app, fetch based on id

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedLessons = course.modules.reduce(
    (acc, m) => acc + m.lessons.filter(l => l.completed).length, 
    0
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <img 
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-48 md:h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <Badge variant="secondary" className="mb-3">Development</Badge>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
              {course.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-primary-foreground/80 text-sm">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {course.duration}
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {course.students.toLocaleString()} students
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-warning text-warning" />
                {course.rating} ({course.reviews} reviews)
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-xl border border-border p-6"
            >
              <h2 className="font-display text-lg font-semibold text-foreground mb-4">
                About This Course
              </h2>
              <p className="text-muted-foreground">{course.description}</p>
            </motion.div>

            {/* Instructor */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-xl border border-border p-6"
            >
              <h2 className="font-display text-lg font-semibold text-foreground mb-4">
                Your Instructor
              </h2>
              <div className="flex items-start gap-4">
                <img 
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-foreground">{course.instructor.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{course.instructor.bio}</p>
                </div>
              </div>
            </motion.div>

            {/* Modules */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-xl border border-border p-6"
            >
              <h2 className="font-display text-lg font-semibold text-foreground mb-4">
                Course Content
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {course.modules.length} modules • {totalLessons} lessons • {course.duration}
              </p>

              <div className="space-y-4">
                {course.modules.map((module, moduleIndex) => (
                  <div key={module.id} className="border border-border rounded-lg overflow-hidden">
                    <div className="bg-secondary/50 px-4 py-3">
                      <h3 className="font-medium text-foreground">
                        Module {moduleIndex + 1}: {module.title}
                      </h3>
                    </div>
                    <div className="divide-y divide-border">
                      {module.lessons.map((lesson) => (
                        <Link 
                          key={lesson.id}
                          to={lesson.locked ? '#' : `/lesson/${lesson.id}`}
                          className={`flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors ${
                            lesson.locked ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                        >
                          {lesson.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-success" />
                          ) : lesson.locked ? (
                            <Lock className="w-5 h-5 text-muted-foreground" />
                          ) : (
                            <Play className="w-5 h-5 text-primary" />
                          )}
                          <span className="flex-1 text-foreground">{lesson.title}</span>
                          <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                          {!lesson.locked && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Progress Card */}
            {course.enrolled && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-card rounded-xl border border-border p-6 sticky top-6"
              >
                <h3 className="font-semibold text-foreground mb-4">Your Progress</h3>
                <div className="text-center mb-4">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-3">
                    <span className="font-display text-3xl font-bold text-primary">
                      {course.progress}%
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {completedLessons} of {totalLessons} lessons completed
                  </p>
                </div>
                <Progress value={course.progress} className="h-2 mb-6" />
                
                <Link to="/lesson/6">
                  <Button variant="hero" className="w-full mb-3">
                    <Play className="w-4 h-4" />
                    Continue Learning
                  </Button>
                </Link>
                
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="bg-secondary rounded-lg p-3">
                    <BookOpen className="w-5 h-5 text-primary mx-auto mb-1" />
                    <p className="text-xs text-muted-foreground">Lessons</p>
                    <p className="font-medium text-foreground">{totalLessons}</p>
                  </div>
                  <div className="bg-secondary rounded-lg p-3">
                    <Award className="w-5 h-5 text-success mx-auto mb-1" />
                    <p className="text-xs text-muted-foreground">Certificate</p>
                    <p className="font-medium text-foreground">Available</p>
                  </div>
                </div>
              </motion.div>
            )}

            {!course.enrolled && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-card rounded-xl border border-border p-6 sticky top-6"
              >
                <div className="text-center mb-6">
                  <p className="text-3xl font-bold text-foreground mb-2">Free</p>
                  <p className="text-sm text-muted-foreground">Lifetime access</p>
                </div>
                <Button variant="hero" className="w-full mb-4">
                  Enroll Now
                </Button>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Full course access
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Certificate of completion
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Downloadable resources
                  </li>
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CourseDetail;
