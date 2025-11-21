import React from 'react';
import { X, ExternalLink } from 'lucide-react';

interface BannerAdProps {
  isOpen: boolean;
  onClose: () => void;
  ad: {
    id: number;
    title: string;
    description: string;
    image: string;
    cta: string;
    color: string;
  } | null;
}

const BannerAd: React.FC<BannerAdProps> = ({ isOpen, onClose, ad }) => {
  if (!isOpen || !ad) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] w-full max-w-sm animate-slide-up">
      <div className="bg-white rounded-lg shadow-2xl overflow-hidden border border-gray-200 flex flex-col">
        {/* Header / Image Area */}
        <div className={`relative h-32 ${ad.color}`}>
          <img 
            src={ad.image} 
            alt={ad.title} 
            className="w-full h-full object-cover opacity-90 mix-blend-overlay"
          />
          <button 
            onClick={onClose}
            className="absolute top-2 right-2 bg-black/30 hover:bg-black/50 text-white rounded-full p-1 transition-colors backdrop-blur-sm"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-0 left-0 p-4 bg-gradient-to-t from-black/80 to-transparent w-full">
            <h3 className="text-white font-bold text-lg shadow-sm">{ad.title}</h3>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-4 bg-white">
          <p className="text-gray-600 text-sm mb-4">{ad.description}</p>
          <button 
            onClick={onClose} // In a real app, this would link somewhere
            className={`w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white ${ad.color} hover:opacity-90 transition-opacity shadow-sm`}
          >
            {ad.cta}
            <ExternalLink className="ml-2 h-3 w-3" />
          </button>
          <div className="mt-2 text-center">
             <span className="text-[10px] text-gray-300 uppercase tracking-widest">Sponsored</span>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default BannerAd;
