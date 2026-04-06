import { motion } from 'motion/react';
import { SectionHeading, Card, Badge } from '../components/UI';
import { DollarSign, Briefcase, TrendingUp, Award, Mail, ExternalLink } from 'lucide-react';

export default function Monetization() {
  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <SectionHeading 
        title="Monetization Hub" 
        subtitle="Turn your passion into a sustainable business. Learn how to diversify your income streams."
        align="left"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {[
          {
            icon: DollarSign,
            title: "Ad Revenue",
            desc: "Optimize your YouTube and Twitch settings for maximum CPM and fill rates."
          },
          {
            icon: Briefcase,
            title: "Sponsorships",
            desc: "Learn how to find, pitch, and negotiate long-term deals with global brands."
          },
          {
            icon: TrendingUp,
            title: "Affiliate Marketing",
            desc: "Master the art of passive income through strategic product recommendations."
          }
        ].map((item, i) => (
          <Card key={i} className="p-8">
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6 border border-primary/30">
              <item.icon className="text-primary" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">{item.title}</h3>
            <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
          </Card>
        ))}
      </div>

      {/* Sponsor Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
        <Card className="p-10 border-primary/30 bg-primary/5" hover={false}>
          <Badge variant="primary">Featured Opportunity</Badge>
          <h2 className="text-3xl font-black mt-6 mb-6">Platinum Casino <br />Affiliate Program</h2>
          <p className="text-white/60 mb-8">
            Join the highest-paying affiliate program in the gaming industry. 
            Get exclusive creator codes, dedicated support, and instant payouts.
          </p>
          <ul className="space-y-4 mb-10">
            <li className="flex items-center space-x-3 text-sm text-white/70">
              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
              <span>Up to 45% Revenue Share</span>
            </li>
            <li className="flex items-center space-x-3 text-sm text-white/70">
              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
              <span>Dedicated Creator Dashboard</span>
            </li>
            <li className="flex items-center space-x-3 text-sm text-white/70">
              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
              <span>Monthly Creator Competitions</span>
            </li>
          </ul>
          <button className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 transition-all neon-purple">
            JOIN AFFILIATE PROGRAM
          </button>
        </Card>

        <Card className="p-10" hover={false}>
          <Badge variant="secondary">Creator Tools</Badge>
          <h2 className="text-3xl font-black mt-6 mb-6">Sponsor Pitch <br />Templates</h2>
          <p className="text-white/60 mb-8">
            Stop sending cold emails that get ignored. Use our proven templates 
            to land your first $1,000 sponsorship.
          </p>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Mail className="text-secondary" size={20} />
                <span className="font-bold text-sm">Initial Outreach Template</span>
              </div>
              <button className="text-secondary text-xs font-bold hover:underline">PREVIEW</button>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Award className="text-secondary" size={20} />
                <span className="font-bold text-sm">Media Kit Example (PDF)</span>
              </div>
              <button className="text-secondary text-xs font-bold hover:underline">DOWNLOAD</button>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <TrendingUp className="text-secondary" size={20} />
                <span className="font-bold text-sm">ROI Report Template</span>
              </div>
              <button className="text-secondary text-xs font-bold hover:underline">PREVIEW</button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
