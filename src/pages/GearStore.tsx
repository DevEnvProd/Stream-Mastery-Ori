import { motion } from 'motion/react';
import { GEAR } from '../constants';
import { Card, Badge, SectionHeading } from '../components/UI';
import { ShoppingCart, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

export default function GearStore() {
  const [filter, setFilter] = useState<'all' | 'camera' | 'audio' | 'lighting' | 'deck' | 'sponsored'>('all');

  const categories = [
    { id: 'all', name: 'All Gear' },
    { id: 'camera', name: 'Cameras' },
    { id: 'audio', name: 'Audio' },
    { id: 'lighting', name: 'Lighting' },
    { id: 'deck', name: 'Stream Decks' },
    { id: 'sponsored', name: 'Partner Bundles' },
  ];

  const filteredGear = filter === 'all' 
    ? GEAR 
    : GEAR.filter(g => g.category === filter);

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <SectionHeading 
        title="Creator Gear Store" 
        subtitle="The best equipment for every budget. Hand-picked by professional creators."
        align="left"
      />

      <div className="flex flex-wrap gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id as any)}
            className={cn(
              "px-6 py-2 rounded-full text-sm font-bold transition-all border",
              filter === cat.id 
                ? "bg-secondary border-secondary text-black neon-blue" 
                : "bg-white/5 border-white/10 text-white/50 hover:bg-white/10"
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredGear.map((item) => (
          <Card key={item.id} className="flex flex-col h-full group">
            <div className="relative h-64 overflow-hidden bg-black/40">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" 
                referrerPolicy="no-referrer" 
              />
              {item.isSponsored && (
                <div className="absolute top-4 right-4">
                  <Badge variant="sponsored">Partner Deal</Badge>
                </div>
              )}
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="text-[10px] font-mono text-secondary mb-1 uppercase tracking-widest">{item.brand}</div>
              <h3 className="text-lg font-bold mb-2">{item.name}</h3>
              <p className="text-white/40 text-xs mb-6 line-clamp-2">{item.description}</p>
              
              <div className="mt-auto">
                <div className="text-2xl font-heading font-black text-white mb-4">{item.price}</div>
                <a 
                  href={item.affiliateLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full bg-white text-black py-3 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-secondary transition-colors"
                >
                  <ShoppingCart size={18} />
                  <span>VIEW ON AMAZON</span>
                  <ExternalLink size={14} className="opacity-50" />
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Affiliate Disclaimer */}
      <div className="mt-20 p-8 glass rounded-2xl text-center">
        <p className="text-white/30 text-xs max-w-2xl mx-auto">
          Disclosure: As an Amazon Associate, Stream Mastery earns from qualifying purchases. 
          We also partner with Shopee, Lazada, and Platinum Casino to bring you exclusive deals. 
          Using our links supports the academy at no extra cost to you.
        </p>
      </div>
    </div>
  );
}
