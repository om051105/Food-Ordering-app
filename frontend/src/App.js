import React, { useState, useEffect, useCallback } from 'react';
import { ShoppingCart, Maximize2, Minimize2, Mic } from 'lucide-react';
import { useNavigate, Routes, Route } from 'react-router-dom';
import { findBestMatch } from './utils/fuzzyMatch';
import { initVoiceCommands } from './utils/voice';
import HomePage from './components/HomePage';
import RestaurantMenu from './components/RestaurantMenu';
import CartView from './components/CartView';
import OrdersPage from './components/OrdersPage';
import FavoritesPage from './components/FavoritesPage';
import ProfilePage from './components/ProfilePage';
import Navigation from './components/Navigation';

const API_BASE_URL = 'http://localhost:5000/api';
const USER_ID = 'user123';

const App = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [restaurants, setRestaurants] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [userOrders, setUserOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState('');
  const [speaking, setSpeaking] = useState(false);

  const fetchRestaurants = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedCategory !== 'All') params.append('category', selectedCategory);
      if (searchQuery) params.append('search', searchQuery);
      
      const response = await fetch(`${API_BASE_URL}/restaurants?${params}`);
      const data = await response.json();
      setRestaurants(data.restaurants || []);
    } catch (error) {
      console.error('Error:', error);
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, searchQuery]);

  const fetchCategories = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`);
      const data = await response.json();
      setCategories(data.categories || ['All']);
    } catch (error) {
      console.error('Error:', error);
    }
  }, []);

  const fetchUserProfile = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/user/${USER_ID}`);
      const data = await response.json();
      setUserProfile(data);
      setFavorites(data.favorites || []);
    } catch (error) {
      console.error('Error:', error);
    }
  }, []);

  const fetchUserOrders = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/${USER_ID}`);
      const data = await response.json();
      setUserOrders(data.orders || []);
    } catch (error) {
      console.error('Error:', error);
    }
  }, []);

  const speakText = useCallback((text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (speaking) return;

      setSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.name.includes('Samantha') || 
        voice.name.includes('David') ||    
        voice.name.includes('Microsoft Zira') || 
        voice.lang === 'en-US'
      );
      if (preferredVoice) utterance.voice = preferredVoice;

      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onend = () => {
        setSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    }
  }, [speaking]);

  const toggleFullscreen = useCallback(() => {
    if (window.screenfull && window.screenfull.isEnabled) {
      window.screenfull.toggle();
      setIsFullscreen(!isFullscreen);
    }
  }, [isFullscreen]);

  const showHelp = useCallback(() => {
    const helpText = `
      Available commands:
      - Search for [food type]
      - Show menu
      - Open cart
      - Go to [home/orders/favorites/profile]
      - Add to cart
      - Place order
      - Show favorites
      - Clear search
    `;
    setVoiceMessage(helpText);
    speakText('Here are the available commands. You can search for food, show menu, open cart, and more.');
    setTimeout(() => setVoiceMessage(''), 8000);
  }, [speakText]);

  const initVoiceAssistant = useCallback(() => {
    if (window.annyang) {
      initVoiceCommands({
        window,
        setVoiceMessage,
        speakText,
        setSearchQuery,
        setSelectedRestaurant,
        setActiveTab,
        setShowCart,
        toggleFullscreen,
        showHelp,
        restaurants,
        findBestMatch,
        navigate
      });
    }
  }, [restaurants, navigate, showHelp, speakText, toggleFullscreen]);



  const toggleVoiceAssistant = () => {
    if (window.annyang) {
      if (!voiceEnabled) {
        window.annyang.start();
        setVoiceMessage('Voice assistant activated. Say "hello" or "help" to get started.');
        speakText('Voice assistant activated. Say hello or help to get started.');
      } else {
        window.annyang.abort();
        setVoiceMessage('Voice assistant deactivated');
        speakText('Voice assistant deactivated');
      }
      setVoiceEnabled(!voiceEnabled);
      setTimeout(() => setVoiceMessage(''), 5000);
    } else {
      setVoiceMessage('Voice assistant not supported in this browser');
      speakText('Voice assistant not supported in this browser');
      setTimeout(() => setVoiceMessage(''), 3000);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchUserProfile();
  }, [fetchUserProfile]);

  useEffect(() => {
    fetchUserOrders();
  }, [fetchUserOrders]);

  useEffect(() => {
    initVoiceAssistant();
  }, [initVoiceAssistant]);

  const toggleFavorite = async (restaurantId) => {
    const isFavorite = favorites.includes(restaurantId);
    const method = isFavorite ? 'DELETE' : 'POST';
    
    try {
      const response = await fetch(`${API_BASE_URL}/user/${USER_ID}/favorites/${restaurantId}`, {
        method: method
      });
      const data = await response.json();
      setFavorites(data.favorites || []);
    } catch (error) {
      console.error('Error:', error);
      if (isFavorite) {
        setFavorites(favorites.filter(id => id !== restaurantId));
      } else {
        setFavorites([...favorites, restaurantId]);
      }
    }
  };

  const addToCart = (restaurant, item) => {
    setCart([...cart, { ...item, restaurant: restaurant.name, restaurantId: restaurant.id }]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const placeOrder = async () => {
    const orderData = {
      user_id: USER_ID,
      items: cart,
      total: getTotalPrice(),
      delivery_address: userProfile?.addresses?.[0]?.address || 'Ludhiana, Punjab'
    };

    try {
      await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      
      setOrderPlaced(true);
      setTimeout(() => {
        setOrderPlaced(false);
        setCart([]);
        setShowCart(false);
        setSelectedRestaurant(null);
        fetchUserOrders();
      }, 3000);
    } catch (error) {
      console.error('Error:', error);
      setOrderPlaced(true);
      setTimeout(() => {
        setOrderPlaced(false);
        setCart([]);
        setShowCart(false);
      }, 3000);
    }
  };

  return (
    <div className={`bg-gray-50 min-h-screen w-full ${isFullscreen ? 'fixed inset-0 overflow-y-auto' : ''}`}>
        <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8">
        {voiceMessage && (
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 max-w-md w-full mx-auto z-50">
            <div className="bg-black bg-opacity-75 text-white px-6 py-4 rounded-xl shadow-lg text-center text-lg animate-fadeIn">
              {speaking && (
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-sm text-green-500">Speaking...</span>
                </div>
              )}
              <div className="whitespace-pre-line">{voiceMessage}</div>
              {voiceEnabled && (
                <div className="text-sm text-gray-300 mt-2">
                  Listening for commands...
                </div>
              )}
            </div>
          </div>
        )}

        <Routes>
          <Route path="/" element={
            !selectedRestaurant && activeTab === 'home' && (
              <HomePage
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                categories={categories}
                restaurants={restaurants}
                loading={loading}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                setSelectedRestaurant={setSelectedRestaurant}
              />
            )
          } />
          <Route path="/orders" element={
            !selectedRestaurant && activeTab === 'orders' && (
              <OrdersPage userOrders={userOrders} />
            )
          } />
          <Route path="/favorites" element={
            !selectedRestaurant && activeTab === 'favorites' && (
              <FavoritesPage
                restaurants={restaurants}
                favorites={favorites}
                setSelectedRestaurant={setSelectedRestaurant}
              />
            )
          } />
          <Route path="/profile" element={
            !selectedRestaurant && activeTab === 'profile' && (
              <ProfilePage
                userProfile={userProfile}
                setActiveTab={setActiveTab}
              />
            )
          } />
        </Routes>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">BB</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              ByteBites
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleVoiceAssistant}
              className={`p-3 rounded-full transition-colors ${
                voiceEnabled ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-500 hover:bg-gray-600'
              }`}
            >
              <Mic className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={toggleFullscreen}
              className="bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 transition-colors"
            >
              {isFullscreen ? (
                <Minimize2 className="w-5 h-5" />
              ) : (
                <Maximize2 className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={() => setShowCart(true)}
              className="relative bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {!selectedRestaurant && activeTab === 'home' && (
          <HomePage
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            categories={categories}
            restaurants={restaurants}
            loading={loading}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            setSelectedRestaurant={setSelectedRestaurant}
          />
        )}
        
        {selectedRestaurant && (
          <RestaurantMenu
            restaurant={selectedRestaurant}
            setSelectedRestaurant={setSelectedRestaurant}
            addToCart={addToCart}
          />
        )}
        
        {!selectedRestaurant && activeTab === 'orders' && (
          <OrdersPage userOrders={userOrders} />
        )}
        
        {!selectedRestaurant && activeTab === 'favorites' && (
          <FavoritesPage
            restaurants={restaurants}
            favorites={favorites}
            setSelectedRestaurant={setSelectedRestaurant}
          />
        )}
        
        {!selectedRestaurant && activeTab === 'profile' && (
          <ProfilePage
            userProfile={userProfile}
            setActiveTab={setActiveTab}
          />
        )}
      </div>

      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        setSelectedRestaurant={setSelectedRestaurant}
      />

      {showCart && (
        <CartView
          cart={cart}
          removeFromCart={removeFromCart}
          getTotalPrice={getTotalPrice}
          placeOrder={placeOrder}
          setShowCart={setShowCart}
        />
      )}

      {orderPlaced && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-2xl text-center max-w-sm mx-4 animate-fadeIn">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Order Placed!</h3>
            <p className="text-gray-600">Your order will be delivered soon</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;