import { motion } from 'motion/react';
import { SectionHeading, Card, Badge } from '../components/UI';
import { Target, DollarSign, Users, Shield, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CasinoGuide() {
  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge variant="sponsored">Sponsored by Platinum Casino</Badge>
            <h1 className="text-4xl md:text-6xl font-black mt-6 mb-8 leading-tight">
              CASINO GAME <br />
              <span className="text-yellow-500">STREAMING PRO</span>
            </h1>
            <p className="text-xl text-white/60 mb-10 leading-relaxed">
              The high-stakes world of casino streaming is exploding. Learn how to build a professional, 
              compliant, and highly profitable channel in this specialized niche.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-yellow-500 text-black px-10 py-4 rounded-full font-black text-lg hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                JOIN THE PROGRAM
              </button>
              <Link to="/courses/casino-streaming-pro" className="glass px-10 py-4 rounded-full font-black text-lg hover:bg-white/10 transition-all">
                VIEW COURSE
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-yellow-500/20 blur-3xl rounded-full" />
            <Card className="relative p-2" hover={false}>
              <img 
                src="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80&w=1200" 
                alt="Casino Streaming" 
                className="rounded-xl w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </Card>
          </div>
        </div>
      </section>

      {/* Why Casino Streaming? */}
      <section className="bg-white/5 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Why Casino Streaming?" 
            subtitle="Explore one of the fastest-growing and most lucrative niches in content creation."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: DollarSign,
                title: "High Revenue Potential",
                desc: "Casino streamers often earn 5-10x more per viewer than traditional gaming streamers through high-value sponsorships."
              },
              {
                icon: Users,
                title: "Dedicated Audience",
                desc: "The casino community is incredibly loyal and highly engaged, leading to better retention and community growth."
              },
              {
                icon: Shield,
                title: "Professional Support",
                desc: "Partnering with Platinum Casino gives you access to dedicated account managers and legal compliance support."
              }
            ].map((item, i) => (
              <Card key={i} className="p-8 text-center">
                <div className="w-16 h-16 bg-yellow-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-yellow-500/30">
                  <item.icon className="text-yellow-500" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Platinum Creator Program */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="glass rounded-3xl p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5">
            <Zap size={300} />
          </div>
          <div className="relative z-10 max-w-3xl">
            <Badge variant="sponsored">Exclusive Partnership</Badge>
            <h2 className="text-4xl md:text-5xl font-black mt-6 mb-8">Platinum Casino <br />Creator Program</h2>
            <p className="text-lg text-white/60 mb-12">
              We're looking for the next generation of casino content stars. Our program provides 
              the tools, the training, and the bankroll to help you succeed.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="flex items-start space-x-4">
                <div className="mt-1 bg-yellow-500 rounded-full p-1"><ArrowRight size={12} className="text-black" /></div>
                <div>
                  <h4 className="font-bold mb-1">Guaranteed Sponsorships</h4>
                  <p className="text-white/40 text-sm">Monthly retainers for qualified creators.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="mt-1 bg-yellow-500 rounded-full p-1"><ArrowRight size={12} className="text-black" /></div>
                <div>
                  <h4 className="font-bold mb-1">Creator Kit Bundle</h4>
                  <p className="text-white/40 text-sm">Pro gear discounts and exclusive overlays.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="mt-1 bg-yellow-500 rounded-full p-1"><ArrowRight size={12} className="text-black" /></div>
                <div>
                  <h4 className="font-bold mb-1">Affiliate Mastery</h4>
                  <p className="text-white/40 text-sm">Highest commission rates in the industry.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="mt-1 bg-yellow-500 rounded-full p-1"><ArrowRight size={12} className="text-black" /></div>
                <div>
                  <h4 className="font-bold mb-1">Legal & Compliance</h4>
                  <p className="text-white/40 text-sm">Full support for global streaming regulations.</p>
                </div>
              </div>
            </div>

            <button className="bg-white text-black px-12 py-4 rounded-full font-black text-lg hover:bg-yellow-500 transition-all">
              APPLY TO PROGRAM
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
