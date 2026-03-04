// utils/history.js
export const addToHistory = (item) => {
  try {
    // Get existing history
    const history = JSON.parse(localStorage.getItem("watchHistory")) || [];
    
    // Ensure it's an array
    const historyArray = Array.isArray(history) ? history : [];
    
    // Remove if already exists (to avoid duplicates)
    const filteredHistory = historyArray.filter(h => h.id !== item.id);
    
    // Add new item at the beginning with timestamp
    const newItem = {
      ...item,
      watchedAt: new Date().toISOString(),
      type: item.title ? 'movie' : 'tv'
    };
    
    // Add to beginning and keep only last 50 items
    const updatedHistory = [newItem, ...filteredHistory].slice(0, 50);
    
    // Save to localStorage
    localStorage.setItem("watchHistory", JSON.stringify(updatedHistory));
    
    console.log("Added to history:", newItem.title || newItem.name);
  } catch (error) {
    console.error("Error adding to history:", error);
  }
};

export const getHistory = () => {
  try {
    const history = JSON.parse(localStorage.getItem("watchHistory")) || [];
    return Array.isArray(history) ? history : [];
  } catch (error) {
    console.error("Error getting history:", error);
    return [];
  }
};

export const clearHistory = () => {
  localStorage.removeItem("watchHistory");
};

export const removeFromHistory = (id) => {
  try {
    const history = getHistory();
    const updatedHistory = history.filter(item => item.id !== id);
    localStorage.setItem("watchHistory", JSON.stringify(updatedHistory));
    return updatedHistory;
  } catch (error) {
    console.error("Error removing from history:", error);
    return [];
  }
};