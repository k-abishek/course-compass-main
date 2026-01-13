import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { 
  Search, 
  Filter, 
  Clock, 
  Users,
  Star,
  Play
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Progress } from '@/components/ui/progress';

const courses = [
  {
    id: 1,
    title: 'React Fundamentals',
    instructor: 'Sarah Johnson',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
    duration: '12 hours',
    students: 2450,
    rating: 4.8,
    progress: 65,
    enrolled: true,
    category: 'Development'
  },
  {
    id: 2,
    title: 'TypeScript Mastery',
    instructor: 'Michael Chen',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=225&fit=crop',
    duration: '15 hours',
    students: 1820,
    rating: 4.9,
    progress: 42,
    enrolled: true,
    category: 'Development'
  },
  {
    id: 3,
    title: 'Node.js Backend',
    instructor: 'Emily Davis',
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=225&fit=crop',
    duration: '18 hours',
    students: 3200,
    rating: 4.7,
    progress: 28,
    enrolled: true,
    category: 'Development'
  },
  {
    id: 4,
    title: 'UI/UX Design Principles',
    instructor: 'Alex Rivera',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=225&fit=crop',
    duration: '10 hours',
    students: 4100,
    rating: 4.9,
    progress: 0,
    enrolled: false,
    category: 'Design'
  },
  {
    id: 5,
    title: 'Python for Data Science',
    instructor: 'Dr. James Wilson',
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=225&fit=crop',
    duration: '20 hours',
    students: 5600,
    rating: 4.8,
    progress: 0,
    enrolled: false,
    category: 'Data Science'
  },
  {
    id: 6,
    title: 'Digital Marketing Essentials',
    instructor: 'Lisa Thompson',
    thumbnail: 'https://images.unsplash.com/photo-1432888622747-4eb9a8f5a70d?w=400&h=225&fit=crop',
    duration: '8 hours',
    students: 2890,
    rating: 4.6,
    progress: 0,
    enrolled: false,
    category: 'Marketing'
  },
];

const categories = ['All', 'Development', 'Design', 'Data Science', 'Marketing', 'Business'];

export const Courses = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showEnrolled, setShowEnrolled] = useState(false);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesEnrolled = !showEnrolled || course.enrolled;
    return matchesSearch && matchesCategory && matchesEnrolled;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Courses
          </h1>
          <p className="text-muted-foreground mt-1">
            Browse and manage your enrolled courses
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search courses..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button 
              variant={showEnrolled ? 'default' : 'outline'}
              onClick={() => setShowEnrolled(!showEnrolled)}
            >
              <Filter className="w-4 h-4 mr-2" />
              My Courses
            </Button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link to={`/course/${course.id}`}>
                <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 group">
                  <div className="relative">
                    <img 
                      src={course.thumbnail} 
                      alt={course.title}
                      className="w-full h-40 object-cover"
                    />
                    {course.enrolled && (
                      <Badge className="absolute top-3 left-3 bg-success text-success-foreground">
                        Enrolled
                      </Badge>
                    )}
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-6 h-6 text-primary-foreground" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {course.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 text-warning fill-warning" />
                        <span className="font-medium text-foreground">{course.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-foreground mb-1 line-clamp-1">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      by {course.instructor}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {course.students.toLocaleString()}
                      </div>
                    </div>

                    {course.enrolled && course.progress > 0 && (
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium text-foreground">{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                    )}

                    {!course.enrolled && (
                      <Button variant="hero" size="sm" className="w-full mt-2">
                        Enroll Now
                      </Button>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No courses found matching your criteria.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Courses;
