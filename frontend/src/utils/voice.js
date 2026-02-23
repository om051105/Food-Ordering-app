// voice.js
import searchCommand from './searchCommand';

export const initVoiceCommands = ({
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
}) => {
  if (!window.annyang) {
    console.log('Speech recognition is not supported');
    return;
  }

  // Configure annyang
  window.annyang.debug(true);
  window.annyang.setLanguage('en-IN');
  
  const selectRestaurantCommand = (name) => {
    const restaurant = findBestMatch(name, restaurants);
    if (restaurant) {
      setSelectedRestaurant(restaurant);
      const message = `Selected ${restaurant.name}. You can now say "show menu" to see the dishes.`;
      setVoiceMessage(message);
      speakText(message);
    } else {
      const notFound = `Could not find a restaurant named ${name}. Please try again or say "help" for available commands.`;
      setVoiceMessage(notFound);
      speakText(notFound);
    }
    setTimeout(() => setVoiceMessage(''), 5000);
  };

  // Define commands
  const commands = {
    // Search variations
    'search *query': searchCommand(setSearchQuery, setVoiceMessage, speakText, restaurants),
    'search for *query': searchCommand(setSearchQuery, setVoiceMessage, speakText, restaurants),
    'find *query': searchCommand(setSearchQuery, setVoiceMessage, speakText, restaurants),
    'look for *query': searchCommand(setSearchQuery, setVoiceMessage, speakText, restaurants),
    'show me *query': searchCommand(setSearchQuery, setVoiceMessage, speakText, restaurants),
    
    // Restaurant selection variations
    'select restaurant *name': selectRestaurantCommand,
    'choose restaurant *name': selectRestaurantCommand,
    'go to restaurant *name': selectRestaurantCommand,
    'open restaurant *name': selectRestaurantCommand,
    'show restaurant *name': selectRestaurantCommand,
    
    // Menu commands
    'show menu': () => navigate('/menu'),
    'open menu': () => navigate('/menu'),
    'go to menu': () => navigate('/menu'),
    
    // Cart commands
    'show cart': () => navigate('/cart'),
    'open cart': () => navigate('/cart'),
    'go to cart': () => navigate('/cart'),
    'view cart': () => navigate('/cart'),
    
    // Favorites commands
    'show favorites': () => navigate('/favorites'),
    'open favorites': () => navigate('/favorites'),
    'go to favorites': () => navigate('/favorites'),
    'view favorites': () => navigate('/favorites'),
    
    // Profile commands
    'show profile': () => navigate('/profile'),
    'open profile': () => navigate('/profile'),
    'go to profile': () => navigate('/profile'),
    'view profile': () => navigate('/profile'),
    
    // Home commands
    'go home': () => navigate('/'),
    'home': () => navigate('/'),
    'back to home': () => navigate('/'),
    'return home': () => navigate('/'),
    
    // Navigation commands
    'go back': () => window.history.back(),
    'back': () => window.history.back(),
    'return': () => window.history.back(),
    'previous': () => window.history.back(),
    
    // System commands
    'toggle full screen': toggleFullscreen,
    'full screen': toggleFullscreen,
    'make full screen': toggleFullscreen,
    'exit full screen': toggleFullscreen,
    'leave full screen': toggleFullscreen,
    'normal screen': toggleFullscreen,
    
    // Help variations
    'help': showHelp,
    'show help': showHelp,
    'what can I say': showHelp,
    'commands': showHelp,
    'show commands': showHelp,
    
    // Greeting variations
    '(hey|hi|hello|hey there)': () => {
      setVoiceMessage('Hello! How can I help you today? You can say: search for food, show menu, open cart, or help');
      speakText('Hello! How can I help you today? You can say: search for food, show menu, open cart, or help');
      setTimeout(() => setVoiceMessage(''), 8000);
    }
  };

  window.annyang.addCommands(commands);
  
  window.annyang.addCallback('error', (err) => {
    console.log('Voice assistant error:', err);
    setVoiceMessage('Sorry, I had trouble understanding. Please try again.');
    speakText('Sorry, I had trouble understanding. Please try again.');
    setTimeout(() => setVoiceMessage(''), 3000);
  });

  window.annyang.addCallback('resultNoMatch', () => {
    setVoiceMessage('I didn\'t understand that command. Say "help" for available commands.');
    speakText('I didn\'t understand that command. Say help for available commands.');
    setTimeout(() => setVoiceMessage(''), 4000);
  });
  
  window.annyang.addCallback('start', () => {
    setVoiceMessage('Voice assistant activated. Say "hello" or "help" to get started.');
    speakText('Voice assistant activated. Say hello or help to get started.');
    setTimeout(() => setVoiceMessage(''), 4000);
  });
};