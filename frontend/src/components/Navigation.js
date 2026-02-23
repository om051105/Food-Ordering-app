import React from 'react';
import { Home, ShoppingBag, Heart, User } from 'lucide-react';

const Navigation = ({ activeTab, setActiveTab, cartItemCount }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 safe-area-bottom">
      <div className="flex justify-around items-center py-4 md:py-5">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center space-y-1 ${
            activeTab === 'home' ? 'text-orange-500' : 'text-gray-500'
          }`}
        >
          <Home className="w-7 h-7" />
          <span className="text-sm">Home</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex flex-col items-center space-y-1 ${
            activeTab === 'orders' ? 'text-orange-500' : 'text-gray-500'
          }`}
        >
          <ShoppingBag className="w-7 h-7" />
          <span className="text-sm">Orders</span>
        </button>

        <button
          onClick={() => setActiveTab('favorites')}
          className={`flex flex-col items-center space-y-1 ${
            activeTab === 'favorites' ? 'text-orange-500' : 'text-gray-500'
          }`}
        >
          <Heart className="w-7 h-7" />
          <span className="text-sm">Favorites</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center space-y-1 ${
            activeTab === 'profile' ? 'text-orange-500' : 'text-gray-500'
          }`}
        >
          <User className="w-7 h-7" />
          <span className="text-sm">Profile</span>
        </button>
      </div>
    </div>
  );
};

export default Navigation;