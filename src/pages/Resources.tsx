import { motion } from 'motion/react';
import { RESOURCES } from '../constants';
import { Card, Badge, SectionHeading } from '../components/UI';
import { Download, FileText, Music, Layout as LayoutIcon } from 'lucide-react';

export default function Resources() {
  const icons = {
    template: FileText,
    overlay: LayoutIcon,
    music: Music,
    background: LayoutIcon,
  };

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <SectionHeading 
        title="Creator Resources" 
        subtitle="Free tools, templates, and assets to help you level up your production value instantly."
        align="left"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {RESOURCES.map((resource) => {
          const Icon = icons[resource.type];
          return (
            <Card key={resource.id} className="p-6 flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden flex-shrink-0">
                <img src={resource.image} alt={resource.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold">{resource.title}</h3>
                  <Badge variant="secondary">{resource.type}</Badge>
                </div>
                <p className="text-white/50 text-sm mb-6">{resource.description}</p>
                <a 
                  href={resource.downloadUrl} 
                  className="inline-flex items-center space-x-2 bg-white/5 hover:bg-white/10 text-white px-6 py-2 rounded-full text-sm font-bold transition-all border border-white/10"
                >
                  <Download size={16} />
                  <span>DOWNLOAD FREE</span>
                </a>
              </div>
            </Card>
          );
        })}
      </div>

      {/* More coming soon */}
      <div className="mt-12 p-12 glass rounded-3xl text-center border-dashed border-2 border-white/10">
        <h3 className="text-xl font-bold mb-2">More Resources Coming Soon</h3>
        <p className="text-white/40">We update our free resource library every month. Stay tuned!</p>
      </div>
    </div>
  );
}
