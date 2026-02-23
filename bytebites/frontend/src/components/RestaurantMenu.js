import React from 'react';
import { ArrowLeft, Clock, MapPin, Star, Plus, Percent } from 'lucide-react';

const RestaurantMenu = ({ restaurant, setSelectedRestaurant, addToCart }) => {
  return (
    <div className="space-y-6">
      {/* Header with Back Button */}
      <button
        onClick={() => setSelectedRestaurant(null)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Restaurants</span>
      </button>

      {/* Restaurant Details */}
      <div>
        <div className="relative mb-4">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-48 object-cover rounded-xl"
          />
          <div className="absolute bottom-3 left-3 bg-white px-3 py-1 rounded-full text-sm font-semibold text-orange-600 flex items-center gap-1">
            <Percent className="w-4 h-4" />
            {restaurant.offer}
          </div>
        </div>

        <h1 className="text-2xl font-bold mb-2">{restaurant.name}</h1>
        <p className="text-gray-600 mb-3">{restaurant.cuisine}</p>

        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span>Ludhiana, Punjab</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-gray-400" />
            <span>{restaurant.time}</span>
          </div>
          <div className="flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded">
            <Star className="w-4 h-4 fill-white" />
            <span>{restaurant.rating}</span>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div>
        <h2 className="text-xl font-bold mb-4">Menu</h2>
        <div className="grid gap-4">
          {restaurant.menu.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-xl shadow-sm flex items-start justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded ${
                      item.veg
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {item.veg ? 'VEG' : 'NON-VEG'}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-2">{item.description}</p>
                <p className="font-medium">₹{item.price}</p>
              </div>
              <button
                onClick={() => addToCart(restaurant, item)}
                className="bg-orange-500 text-white p-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantMenu;
