import React, { useState } from 'react';
import { Ad, User, Message } from '../types';
import { X, MapPin, ShieldCheck, MessageCircle, AlertCircle } from 'lucide-react';
import ChatInterface from './ChatInterface';

interface AdDetailsModalProps {
  ad: Ad | null;
  currentUser: User | null;
  messages: Message[];
  isOpen: boolean;
  onClose: () => void;
  onSendMessage: (content: string, adId: string, receiverId: string) => void;
  onLoginRequired: () => void;
}

const AdDetailsModal: React.FC<AdDetailsModalProps> = ({ 
  ad, 
  currentUser, 
  messages, 
  isOpen, 
  onClose, 
  onSendMessage,
  onLoginRequired
}) => {
  const [showChat, setShowChat] = useState(false);

  if (!isOpen || !ad) return null;

  const handleContactClick = () => {
    if (!currentUser) {
        onLoginRequired();
        return;
    }
    setShowChat(true);
  };

  const handleSend = (content: string) => {
    if (!currentUser) return;
    onSendMessage(content, ad.id, ad.sellerId);
  };

  // Filter messages for this specific ad conversation
  // In a real app, you'd group by conversation ID. Here, simple filtering.
  const currentAdMessages = messages.filter(m => m.adId === ad.id);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
       <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:p-0">
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity" onClick={onClose}></div>
        
        <div className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
            <div className="absolute top-0 right-0 pt-4 pr-4 z-10">
                <button onClick={onClose} className="bg-white rounded-full p-1 text-gray-400 hover:text-gray-500 shadow-sm">
                    <X className="h-6 w-6" />
                </button>
            </div>

            <div className="flex flex-col md:flex-row h-full md:h-[600px]">
                {/* Left: Image and Basic Info */}
                <div className="w-full md:w-1/2 bg-black flex items-center justify-center relative group">
                     <img 
                        src={ad.images[0]} 
                        alt={ad.title} 
                        className="max-h-[400px] md:max-h-full w-full object-contain"
                    />
                </div>

                {/* Right: Details and Action */}
                <div className="w-full md:w-1/2 p-6 overflow-y-auto flex flex-col">
                    <div className="mb-1">
                        <span className="text-sm font-bold tracking-wider text-blue-600 uppercase">{ad.category}</span>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{ad.title}</h2>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{ad.price.toLocaleString()} <span className="text-lg font-normal text-gray-500">{ad.currency}</span></h3>
                    
                    <div className="flex items-center text-gray-500 mb-6 text-sm">
                        <MapPin className="h-4 w-4 mr-1" />
                        {ad.location}
                        <span className="mx-2">•</span>
                        <span>Posted {ad.postedAt.toLocaleDateString()}</span>
                    </div>

                    {/* Seller Info Box */}
                    <div className="bg-gray-50 p-4 rounded-lg mb-6 border border-gray-100">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center">
                                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                                    {ad.sellerName.charAt(0)}
                                </div>
                                <div className="ml-3">
                                    <p className="text-sm font-medium text-gray-900">{ad.sellerName}</p>
                                    <p className="text-xs text-gray-500">Member since 2023</p>
                                </div>
                            </div>
                            <ShieldCheck className="h-5 w-5 text-green-500" />
                        </div>
                    </div>

                    {/* Toggle between Description and Chat */}
                    {showChat && currentUser ? (
                        <div className="flex-1 flex flex-col">
                             <div className="flex justify-between items-center mb-2">
                                <h4 className="font-bold">Conversation</h4>
                                <button onClick={() => setShowChat(false)} className="text-xs text-blue-600 underline">Back to details</button>
                             </div>
                            <ChatInterface 
                                currentUser={currentUser}
                                otherUserName={ad.sellerName}
                                messages={currentAdMessages}
                                onSendMessage={handleSend}
                            />
                        </div>
                    ) : (
                        <>
                            <div className="prose prose-sm text-gray-600 mb-8 flex-1">
                                <h4 className="text-gray-900 font-semibold mb-2">Description</h4>
                                <p className="whitespace-pre-line">{ad.description}</p>
                            </div>

                            <div className="mt-auto">
                                <div className="bg-yellow-50 p-3 rounded-md mb-4 flex items-start">
                                    <AlertCircle className="h-5 w-5 text-yellow-400 mr-2 flex-shrink-0 mt-0.5" />
                                    <p className="text-xs text-yellow-700">
                                        For your security, communicate only through the SOOQonline secure messaging system. Never transfer money before inspecting the product.
                                    </p>
                                </div>

                                <button 
                                    onClick={handleContactClick}
                                    className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 shadow-lg transition-all"
                                >
                                    <MessageCircle className="h-5 w-5 mr-2" />
                                    Contact Seller Securely
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
       </div>
    </div>
  );
};

export default AdDetailsModal;