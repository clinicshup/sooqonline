import React from 'react';
import { User } from '../types';
import { PlusCircle, User as UserIcon, LogOut } from 'lucide-react';

interface NavbarProps {
  user: User | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  onPostAdClick: () => void;
  onHomeClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLoginClick, onLogoutClick, onPostAdClick, onHomeClick }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={onHomeClick}>
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-blue-600">SOOQonline</span>
              <span className="ml-2 text-xs text-gray-500 hidden sm:block">Classifieds</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={onPostAdClick}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
            >
              <PlusCircle className="h-4 w-4 mr-2" />
              Post Ad
            </button>

            {user ? (
              <div className="flex items-center space-x-3 ml-2">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-sm font-medium text-gray-900">{user.name}</span>
                  <span className="text-xs text-gray-500">{user.email}</span>
                </div>
                <img 
                  src={user.avatar || 'https://via.placeholder.com/40'} 
                  alt={user.name}
                  className="h-8 w-8 rounded-full border border-gray-300"
                />
                <button 
                  onClick={onLogoutClick}
                  className="p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <UserIcon className="h-4 w-4 mr-2" />
                Log In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;