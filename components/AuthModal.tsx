import React from 'react';
import { User } from '../types';
import { INITIAL_USERS } from '../constants';
import { X } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  if (!isOpen) return null;

  const handleLogin = (role: 'seller' | 'buyer') => {
    const user = role === 'seller' ? INITIAL_USERS.seller : INITIAL_USERS.buyer;
    onLogin(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5"/>
        </button>
        
        <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Welcome to SOOQonline</h2>
            <p className="text-gray-500 text-sm mt-1">Choose an account type to demo the app</p>
        </div>

        <div className="space-y-4">
            <button
                onClick={() => handleLogin('seller')}
                className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-left flex items-center group"
            >
                <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-4 group-hover:bg-blue-200">S</div>
                <div>
                    <p className="font-semibold text-gray-900">Continue as Seller</p>
                    <p className="text-xs text-gray-500">Post ads, manage products</p>
                </div>
            </button>

            <button
                onClick={() => handleLogin('buyer')}
                className="w-full p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-left flex items-center group"
            >
                <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold mr-4 group-hover:bg-green-200">B</div>
                <div>
                    <p className="font-semibold text-gray-900">Continue as Buyer</p>
                    <p className="text-xs text-gray-500">Browse ads, chat with sellers</p>
                </div>
            </button>
        </div>
        
        <div className="mt-6 text-center text-xs text-gray-400">
            <p>This is a demo environment. No real authentication required.</p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;