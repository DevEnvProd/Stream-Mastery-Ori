import { motion } from 'motion/react';
import { SectionHeading, Card } from '../components/UI';
import { Mail, MapPin, Globe, MessageSquare } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-24">
        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
          WE BUILD THE <br />
          <span className="gradient-text">NEXT GENERATION</span> <br />
          OF CREATORS.
        </h1>
        <p className="text-xl text-white/60 leading-relaxed">
          Stream Mastery was founded in 2024 with a simple mission: to provide world-class education 
          for the creator economy. We believe that anyone with a passion and a camera should have 
          the tools to build a global audience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
        <div>
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-white/50 leading-relaxed mb-6">
            The landscape of digital media is shifting. Traditional TV is being replaced by 
            independent creators. Our goal is to bridge the gap between "streaming as a hobby" 
            and "streaming as a career."
          </p>
          <p className="text-white/50 leading-relaxed">
            Through our partnerships with industry giants like Platinum Casino, Elgato, and Sony, 
            we provide our students with exclusive opportunities that can't be found anywhere else.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="glass p-8 rounded-2xl text-center">
            <div className="text-4xl font-black text-primary mb-2">2024</div>
            <div className="text-xs text-white/40 uppercase tracking-widest font-bold">Founded</div>
          </div>
          <div className="glass p-8 rounded-2xl text-center">
            <div className="text-4xl font-black text-secondary mb-2">50K+</div>
            <div className="text-xs text-white/40 uppercase tracking-widest font-bold">Students</div>
          </div>
          <div className="glass p-8 rounded-2xl text-center">
            <div className="text-4xl font-black text-accent mb-2">15</div>
            <div className="text-xs text-white/40 uppercase tracking-widest font-bold">Coaches</div>
          </div>
          <div className="glass p-8 rounded-2xl text-center">
            <div className="text-4xl font-black text-white mb-2">Global</div>
            <div className="text-xs text-white/40 uppercase tracking-widest font-bold">Presence</div>
          </div>
        </div>
      </div>

      <SectionHeading title="Contact Us" subtitle="Have questions or interested in a partnership? Reach out to our team." align="left" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="p-8">
          <Mail className="text-primary mb-4" size={24} />
          <h3 className="font-bold mb-2">General Inquiries</h3>
          <p className="text-white/50 text-sm">hello@streammastery.com</p>
        </Card>
        <Card className="p-8">
          <MessageSquare className="text-secondary mb-4" size={24} />
          <h3 className="font-bold mb-2">Partnerships</h3>
          <p className="text-white/50 text-sm">partners@streammastery.com</p>
        </Card>
        <Card className="p-8">
          <MapPin className="text-accent mb-4" size={24} />
          <h3 className="font-bold mb-2">Global HQ</h3>
          <p className="text-white/50 text-sm">Singapore / Remote</p>
        </Card>
      </div>
    </div>
  );
}
