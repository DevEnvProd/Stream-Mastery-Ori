import { motion } from 'motion/react';
import { Link, NavLink } from 'react-router-dom';
import { Play, ShoppingBag, Users, BookOpen, Info, DollarSign, Layout } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function Navbar() {
  const navItems = [
    { name: 'Courses', path: '/courses', icon: BookOpen },
    { name: 'Gear', path: '/gear', icon: ShoppingBag },
    { name: 'Spotlight', path: '/spotlight', icon: Users },
    { name: 'Resources', path: '/resources', icon: Layout },
    { name: 'Monetization', path: '/monetization', icon: DollarSign },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center neon-purple">
              <Play className="text-white fill-current" size={20} />
            </div>
            <span className="font-heading text-xl font-black tracking-tighter">
              STREAM<span className="text-primary">MASTERY</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "text-sm font-medium transition-colors hover:text-primary flex items-center space-x-1",
                    isActive ? "text-primary" : "text-white/70"
                  )
                }
              >
                <item.icon size={16} />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <Link
              to="/about"
              className="text-white/70 hover:text-white transition-colors"
            >
              <Info size={20} />
            </Link>
            <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-full font-bold text-sm transition-all neon-purple">
              JOIN ACADEMY
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <Play className="text-white fill-current" size={16} />
              </div>
              <span className="font-heading text-lg font-black">STREAM MASTERY</span>
            </div>
            <p className="text-white/50 max-w-md mb-6">
              The ultimate creator academy for aspiring streamers, YouTubers, and content creators. 
              Level up your content, build your audience, and live your passion.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons Placeholder */}
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                <span className="text-xs">TW</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                <span className="text-xs">YT</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                <span className="text-xs">TK</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm mb-6 uppercase tracking-widest">Academy</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/courses" className="hover:text-primary transition-colors">All Courses</Link></li>
              <li><Link to="/resources" className="hover:text-primary transition-colors">Free Resources</Link></li>
              <li><Link to="/spotlight" className="hover:text-primary transition-colors">Success Stories</Link></li>
              <li><Link to="/monetization" className="hover:text-primary transition-colors">Monetization Hub</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm mb-6 uppercase tracking-widest">Partners</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/casino-streaming" className="hover:text-primary transition-colors">Platinum Casino</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Amazon Affiliate</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shopee Partner</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Lazada Creator</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-white/30 text-xs">
          <p>© 2026 STREAM MASTERY. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
