import React, { useState, useMemo, useEffect } from 'react';
import { Ad, Category, User, Message } from './types';
import { MOCK_ADS } from './services/mockData';
import { BANNER_ADS } from './constants';
import Navbar from './components/Navbar';
import CategoryList from './components/CategoryList';
import AdCard from './components/AdCard';
import CreateAdModal from './components/CreateAdModal';
import AdDetailsModal from './components/AdDetailsModal';
import AuthModal from './components/AuthModal';
import BannerAd from './components/BannerAd';
import { Search } from 'lucide-react';

const App: React.FC = () => {
  // App State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [ads, setAds] = useState<Ad[]>(MOCK_ADS);
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Messages State
  const [messages, setMessages] = useState<Message[]>([]);

  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);

  // Banner Ad State
  const [showBannerAd, setShowBannerAd] = useState(false);
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  // Logic
  const filteredAds = useMemo(() => {
    return ads.filter(ad => {
      const matchesCategory = selectedCategory === Category.ALL || ad.category === selectedCategory;
      const matchesSearch = ad.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            ad.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [ads, selectedCategory, searchQuery]);

  // Setup Ad Timer
  useEffect(() => {
    const adInterval = setInterval(() => {
      // Rotate to next ad index (0-7)
      setCurrentBannerIndex(prevIndex => (prevIndex + 1) % BANNER_ADS.length);
      setShowBannerAd(true);
    }, 50000); // 50 seconds

    return () => clearInterval(adInterval);
  }, []);

  const handlePostAdClick = () => {
    if (!currentUser) {
      setIsAuthModalOpen(true);
    } else {
      setIsCreateModalOpen(true);
    }
  };

  const handleCreateAd = (newAdData: Omit<Ad, 'id' | 'sellerId' | 'sellerName' | 'postedAt'>) => {
    if (!currentUser) return;

    const newAd: Ad = {
      ...newAdData,
      id: Math.random().toString(36).substr(2, 9),
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      postedAt: new Date()
    };

    setAds([newAd, ...ads]);
  };

  const handleSendMessage = (content: string, adId: string, receiverId: string) => {
    if (!currentUser) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      receiverId: receiverId,
      content: content,
      timestamp: new Date(),
      adId: adId
    };

    setMessages([...messages, newMessage]);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar 
        user={currentUser}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogoutClick={() => setCurrentUser(null)}
        onPostAdClick={handlePostAdClick}
        onHomeClick={() => {
            setSelectedCategory(Category.ALL);
            setSearchQuery('');
        }}
      />

      {/* Hero Search Section */}
      <div className="bg-blue-600 py-12 px-4 sm:px-6 lg:px-8 text-center">
         <h1 className="text-3xl font-extrabold text-white sm:text-4xl mb-6">
            Find anything instantly on SOOQonline
         </h1>
         <div className="max-w-2xl mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-4 border-transparent rounded-lg leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-0 shadow-lg sm:text-lg"
                placeholder="What are you looking for? (e.g. Camry, Apartment, iPhone)"
            />
         </div>
      </div>

      <CategoryList 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">
                {selectedCategory === Category.ALL ? 'Fresh Recommendations' : `${selectedCategory} Listings`}
            </h2>
            <span className="text-sm text-gray-500">{filteredAds.length} results found</span>
        </div>

        {filteredAds.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAds.map(ad => (
                <AdCard 
                    key={ad.id} 
                    ad={ad} 
                    onClick={() => setSelectedAd(ad)}
                />
            ))}
            </div>
        ) : (
            <div className="text-center py-20">
                <p className="text-gray-500 text-lg">No ads found. Try adjusting your search or filters.</p>
                <button 
                    onClick={() => {setSelectedCategory(Category.ALL); setSearchQuery('')}}
                    className="mt-4 text-blue-600 font-medium hover:underline"
                >
                    Clear all filters
                </button>
            </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-500 text-sm">© 2024 SOOQonline. All rights reserved.</p>
            <p className="text-gray-400 text-xs mt-2">Secure. Fast. Reliable.</p>
         </div>
      </footer>

      {/* Modals */}
      <CreateAdModal 
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateAd}
      />

      <AdDetailsModal
        ad={selectedAd}
        isOpen={!!selectedAd}
        onClose={() => setSelectedAd(null)}
        currentUser={currentUser}
        messages={messages}
        onSendMessage={handleSendMessage}
        onLoginRequired={() => {
            setSelectedAd(null);
            setIsAuthModalOpen(true);
        }}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={setCurrentUser}
      />

      {/* Pop-under Banner Ad */}
      <BannerAd 
        isOpen={showBannerAd}
        onClose={() => setShowBannerAd(false)}
        ad={BANNER_ADS[currentBannerIndex]}
      />
    </div>
  );
};

export default App;
