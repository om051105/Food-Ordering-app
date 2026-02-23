// searchCommand.js
const searchCommand = (setSearchQuery, setVoiceMessage, speakText, restaurants) => (query) => {
  setSearchQuery(query);
  const confirmMessage = `Searching for ${query}...`;
  setVoiceMessage(confirmMessage);
  speakText(confirmMessage);
  setTimeout(() => {
    if (restaurants.length === 0) {
      const noResults = `No results found for ${query}. Try a different search.`;
      setVoiceMessage(noResults);
      speakText(noResults);
    }
  }, 2000);
  setTimeout(() => setVoiceMessage(''), 5000);
};

export default searchCommand;