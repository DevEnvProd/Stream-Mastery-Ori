import { motion } from 'motion/react';
import { SPOTLIGHTS } from '../constants';
import { Card, Badge, SectionHeading } from '../components/UI';

export default function SpotlightPage() {
  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <SectionHeading 
        title="Creator Success Stories" 
        subtitle="Meet the creators who have transformed their lives through the Stream Mastery Academy."
        align="left"
      />

      <div className="space-y-12">
        {SPOTLIGHTS.map((spotlight, index) => (
          <motion.div
            key={spotlight.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-8 md:p-12" hover={false}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                <div className="lg:col-span-1">
                  <div className="relative aspect-square rounded-3xl overflow-hidden border-4 border-primary/20">
                    <img 
                      src={spotlight.image} 
                      alt={spotlight.name} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer" 
                    />
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-4 mb-4">
                    <Badge variant={spotlight.isSponsored ? 'sponsored' : 'primary'}>
                      {spotlight.isSponsored ? 'Partner Creator' : 'Academy Graduate'}
                    </Badge>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black mb-4">{spotlight.name}</h2>
                  <h3 className="text-xl text-primary font-bold mb-8">{spotlight.title}</h3>
                  
                  <div className="prose prose-invert max-w-none mb-12">
                    <p className="text-lg text-white/70 leading-relaxed italic">
                      "{spotlight.story}"
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 border-t border-white/10">
                    {spotlight.metrics.map((m, i) => (
                      <div key={i}>
                        <div className="text-3xl font-heading font-black text-white mb-1">{m.value}</div>
                        <div className="text-xs text-white/40 uppercase tracking-widest font-bold">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-24 glass rounded-3xl p-12 text-center">
        <h2 className="text-3xl font-black mb-4">Ready to be our next success story?</h2>
        <p className="text-white/50 mb-8 max-w-xl mx-auto">
          Join thousands of creators who are building their future with Stream Mastery. 
          Your journey starts with a single click.
        </p>
        <button className="bg-primary text-white px-10 py-4 rounded-full font-black text-lg hover:bg-primary/90 transition-all neon-purple">
          JOIN THE ACADEMY
        </button>
      </div>
    </div>
  );
}
