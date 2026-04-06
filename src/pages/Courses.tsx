import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { COURSES } from '../constants';
import { Card, Badge, SectionHeading } from '../components/UI';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

export default function Courses() {
  const [filter, setFilter] = useState<'all' | 'streaming' | 'editing' | 'growth' | 'monetization' | 'sponsored'>('all');

  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'streaming', name: 'Streaming' },
    { id: 'editing', name: 'Video Editing' },
    { id: 'growth', name: 'Audience Growth' },
    { id: 'monetization', name: 'Monetization' },
    { id: 'sponsored', name: 'Sponsored' },
  ];

  const filteredCourses = filter === 'all' 
    ? COURSES 
    : COURSES.filter(c => c.category === filter);

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <SectionHeading 
        title="Creator Academy" 
        subtitle="Professional training designed to take you from a hobbyist to a full-time content creator."
        align="left"
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id as any)}
            className={cn(
              "px-6 py-2 rounded-full text-sm font-bold transition-all border",
              filter === cat.id 
                ? "bg-primary border-primary text-white neon-purple" 
                : "bg-white/5 border-white/10 text-white/50 hover:bg-white/10"
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map((course) => (
          <Link key={course.id} to={`/courses/${course.slug}`}>
            <Card className="h-full flex flex-col">
              <div className="relative h-56 overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4">
                  <Badge variant={course.isSponsored ? 'sponsored' : 'primary'}>
                    {course.isSponsored ? 'Sponsored' : course.category}
                  </Badge>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="text-xs font-mono text-primary mb-2 uppercase tracking-widest">{course.instructor}</div>
                <h3 className="text-2xl font-bold mb-4">{course.title}</h3>
                <p className="text-white/50 text-sm mb-8 flex-grow">{course.description}</p>
                <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono text-white/40">
                  <div className="flex items-center space-x-4">
                    <span>{course.modules} MODULES</span>
                    <span>•</span>
                    <span>{course.duration}</span>
                  </div>
                  <span className="text-primary font-bold">ENROLL NOW</span>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
