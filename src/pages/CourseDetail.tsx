import { useParams, Link } from 'react-router-dom';
import { COURSES } from '../constants';
import { Badge, Card } from '../components/UI';
import { Play, CheckCircle, Clock, BookOpen, User, ArrowLeft } from 'lucide-react';

export default function CourseDetail() {
  const { slug } = useParams();
  const course = COURSES.find(c => c.slug === slug);

  if (!course) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="text-4xl font-black mb-4">Course Not Found</h1>
        <Link to="/courses" className="text-primary hover:underline">Back to Courses</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <Link to="/courses" className="inline-flex items-center space-x-2 text-white/50 hover:text-white mb-8 transition-colors">
        <ArrowLeft size={16} />
        <span>Back to Courses</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <div className="mb-8">
            <Badge variant={course.isSponsored ? 'sponsored' : 'primary'}>
              {course.isSponsored ? 'Sponsored' : course.category}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-black mt-6 mb-6 leading-tight">{course.title}</h1>
            <p className="text-xl text-white/60 leading-relaxed mb-8">{course.description}</p>
            
            <div className="flex flex-wrap gap-6 text-sm text-white/40 font-mono">
              <div className="flex items-center space-x-2">
                <User size={16} className="text-primary" />
                <span>{course.instructor}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={16} className="text-primary" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <BookOpen size={16} className="text-primary" />
                <span>{course.modules} Modules</span>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">What you'll learn</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Professional technical setup",
                "Audience engagement techniques",
                "Monetization strategies",
                "Platform-specific growth hacks",
                "Content scheduling & planning",
                "Brand partnership negotiation"
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <CheckCircle size={20} className="text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-white/70">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Course Curriculum</h2>
            <div className="space-y-4">
              {Array.from({ length: course.modules }).map((_, i) => (
                <div key={i} className="glass p-4 rounded-xl flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold text-white/30 group-hover:text-primary transition-colors">
                      {i + 1}
                    </div>
                    <span className="font-bold text-white/80">Module {i + 1}: {i === 0 ? 'Introduction' : 'Advanced Techniques'}</span>
                  </div>
                  <Play size={16} className="text-white/20 group-hover:text-primary transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="p-8 sticky top-32" hover={false}>
            <div className="relative aspect-video rounded-xl overflow-hidden mb-8">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center neon-purple">
                  <Play size={24} fill="currentColor" />
                </div>
              </div>
            </div>
            
            <div className="text-3xl font-heading font-black mb-6">FREE <span className="text-sm font-sans font-normal text-white/40 line-through ml-2">$199</span></div>
            
            <button className="w-full bg-primary text-white py-4 rounded-xl font-bold mb-4 hover:bg-primary/90 transition-all neon-purple">
              ENROLL NOW
            </button>
            <p className="text-center text-xs text-white/30">Lifetime access • Certificate of completion</p>
            
            <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/50">Skill Level</span>
                <span className="font-bold">Beginner to Pro</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/50">Language</span>
                <span className="font-bold">English</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/50">Last Updated</span>
                <span className="font-bold">April 2026</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
