import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, Star, Zap, Shield, Globe } from 'lucide-react';
import { COURSES, GEAR, SPOTLIGHTS } from '../constants';
import { Card, Badge, SectionHeading } from '../components/UI';

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="secondary">The Ultimate Creator Academy</Badge>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-8xl font-black mt-6 mb-8 leading-tight tracking-tighter"
          >
            LEVEL UP YOUR <br />
            <span className="gradient-text">CONTENT.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/60 mb-12 max-w-3xl mx-auto font-medium"
          >
            "Build your audience. Live your passion. Master the art of streaming and content creation with global industry experts."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/courses" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-full font-black text-lg transition-all neon-purple flex items-center justify-center space-x-2">
              <Play size={20} fill="currentColor" />
              <span>START LEARNING</span>
            </Link>
            <Link to="/gear" className="w-full sm:w-auto glass hover:bg-white/10 text-white px-10 py-4 rounded-full font-black text-lg transition-all flex items-center justify-center space-x-2">
              <Star size={20} />
              <span>GEAR STORE</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all"
          >
            <span className="font-platform text-2xl font-bold">TWITCH</span>
            <span className="font-platform text-2xl font-bold">YOUTUBE</span>
            <span className="font-platform text-2xl font-bold">TIKTOK</span>
            <span className="font-platform text-2xl font-bold">KICK</span>
          </motion.div>
        </div>
      </section>

      {/* Sponsor Banner */}
      <section className="py-12 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-yellow-500/20 rounded-2xl flex items-center justify-center border border-yellow-500/30">
              <Zap className="text-yellow-500" size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold">Platinum Casino Creator Program</h3>
              <p className="text-white/50">Exclusive sponsorships for gaming & slot creators. Apply today.</p>
            </div>
          </div>
          <Link to="/casino-streaming" className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-white/90 transition-colors">
            APPLY NOW
          </Link>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <SectionHeading 
          title="Master Your Craft" 
          subtitle="From technical setup to viral growth strategies, our courses cover everything you need to succeed."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COURSES.slice(0, 3).map((course) => (
            <Link key={course.id} to={`/courses/${course.slug}`}>
              <Card className="h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4">
                    <Badge variant={course.isSponsored ? 'sponsored' : 'primary'}>
                      {course.isSponsored ? 'Sponsored' : course.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold mb-3">{course.title}</h3>
                  <p className="text-white/50 text-sm mb-6 line-clamp-2">{course.description}</p>
                  <div className="mt-auto flex items-center justify-between text-xs font-mono text-white/40">
                    <span>{course.modules} MODULES</span>
                    <span>{course.duration}</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/courses" className="inline-flex items-center space-x-2 text-primary font-bold hover:underline">
            <span>View All Courses</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { label: 'Active Students', value: '50K+' },
            { label: 'Courses', value: '120+' },
            { label: 'Partner Brands', value: '45+' },
            { label: 'Success Rate', value: '92%' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-4xl md:text-5xl font-heading font-black text-primary mb-2 tracking-tighter">{stat.value}</div>
              <div className="text-white/40 text-sm uppercase tracking-widest font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Creator Spotlight */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <SectionHeading 
          title="Creator Spotlight" 
          subtitle="Real stories from creators who turned their passion into a full-time career."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SPOTLIGHTS.map((spotlight) => (
            <Card key={spotlight.id} className="p-8 flex flex-col md:flex-row gap-8 items-center" hover={false}>
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-2xl overflow-hidden flex-shrink-0 border-2 border-primary/20">
                <img src={spotlight.image} alt={spotlight.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold">{spotlight.name}</h3>
                  {spotlight.isSponsored && <Badge variant="sponsored">Partner</Badge>}
                </div>
                <h4 className="text-primary font-bold mb-4">{spotlight.title}</h4>
                <p className="text-white/60 mb-6 italic">"{spotlight.story}"</p>
                <div className="flex gap-8">
                  {spotlight.metrics.map((m, i) => (
                    <div key={i}>
                      <div className="text-xl font-mono font-bold">{m.value}</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto glass rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Globe size={120} />
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-4">Join Creator Weekly</h2>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">
            Get the latest algorithm updates, gear reviews, and monetization tips delivered to your inbox every Monday.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow bg-white/5 border border-white/10 rounded-full px-6 py-3 focus:outline-none focus:border-primary transition-colors"
            />
            <button className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-all neon-purple">
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
