import React from 'react';
import { Ad } from '../types';
import { MapPin, Clock } from 'lucide-react';

interface AdCardProps {
  ad: Ad;
  onClick: () => void;
}

const AdCard: React.FC<AdCardProps> = ({ ad, onClick }) => {
  const formatTime = (date: Date) => {
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  return (
    <div 
        onClick={onClick}
        className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden cursor-pointer border border-gray-100 flex flex-col"
    >
      <div className="relative h-48 w-full overflow-hidden bg-gray-200">
        <img 
            src={ad.images[0]} 
            alt={ad.title} 
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
            <p className="text-white font-bold text-lg">{ad.price.toLocaleString()} {ad.currency}</p>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start">
            <span className="text-xs font-semibold px-2 py-1 bg-blue-50 text-blue-600 rounded-md mb-2">
                {ad.category}
            </span>
            <span className="text-xs text-gray-400 flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {formatTime(ad.postedAt)}
            </span>
        </div>
        
        <h3 className="text-base font-medium text-gray-900 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
            {ad.title}
        </h3>
        
        <div className="mt-auto flex items-center text-gray-500 text-sm pt-2 border-t border-gray-100">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="truncate">{ad.location}</span>
        </div>
      </div>
    </div>
  );
};

export default AdCard;