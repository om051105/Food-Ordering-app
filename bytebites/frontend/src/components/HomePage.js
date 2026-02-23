import React from 'react';
import { Search, MapPin, Star, Clock, Percent, Heart, Loader } from 'lucide-react';

const HomePage = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  categories,
  restaurants,
  loading,
  favorites,
  toggleFavorite,
  setSelectedRestaurant
}) => {
  return (
    <div className="space-y-6 pb-20">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 rounded-2xl text-white">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-5 h-5" />
          <span className="font-semibold">Ludhiana, Punjab</span>
        </div>
        <h1 className="text-3xl font-bold mb-2">What's on your mind?</h1>
        <p className="opacity-90">Order from your favorite restaurants</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search for restaurants or cuisines"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedCategory === category
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <Loader className="w-8 h-8 animate-spin text-orange-500" />
        </div>
      ) : (
        <div>
          <h2 className="text-xl font-bold mb-4">Popular Restaurants</h2>
          <div className="grid gap-4">
            {restaurants.map(restaurant => (
              <div
                key={restaurant.id}
                onClick={() => setSelectedRestaurant(restaurant)}
                className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="relative">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-48 object-cover"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(restaurant.id);
                    }}
                    className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-lg"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.includes(restaurant.id)
                          ? 'fill-red-500 text-red-500'
                          : 'text-gray-400'
                      }`}
                    />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-3 py-1 rounded-full text-sm font-semibold text-orange-600 flex items-center gap-1">
                    <Percent className="w-4 h-4" />
                    {restaurant.offer}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold mb-1">{restaurant.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{restaurant.cuisine}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded font-semibold">
                        <Star className="w-4 h-4 fill-white" />
                        {restaurant.rating}
                      </span>
                      <span className="flex items-center gap-1 text-gray-600">
                        <Clock className="w-4 h-4" />
                        {restaurant.time}
                      </span>
                    </div>
                    <span className="text-gray-600">₹{restaurant.price} for two</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;