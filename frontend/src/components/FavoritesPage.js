import React from 'react';

const FavoritesPage = ({ restaurants, favorites, setSelectedRestaurant }) => {
  const favoriteRestaurants = restaurants.filter(restaurant => 
    favorites.includes(restaurant.id)
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Your Favorites</h2>
      {favoriteRestaurants.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No favorite restaurants yet</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {favoriteRestaurants.map(restaurant => (
            <div
              key={restaurant.id}
              onClick={() => setSelectedRestaurant(restaurant)}
              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex gap-4">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-bold mb-1">{restaurant.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{restaurant.cuisine}</p>
                  <div className="flex items-center gap-3">
                    <span className="bg-green-500 text-white text-sm px-2 py-1 rounded">
                      ★ {restaurant.rating}
                    </span>
                    <span className="text-sm text-gray-500">{restaurant.time}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;