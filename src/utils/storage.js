import AsyncStorage from '@react-native-async-storage/async-storage';

const ITEMS_KEY = '@beverage_pos:items';
const HISTORY_KEY = '@beverage_pos:history';

// Items storage
export const getItems = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(ITEMS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error reading items:', e);
    return [];
  }
};

export const saveItems = async (items) => {
  try {
    const jsonValue = JSON.stringify(items);
    await AsyncStorage.setItem(ITEMS_KEY, jsonValue);
    return true;
  } catch (e) {
    console.error('Error saving items:', e);
    return false;
  }
};

// History storage
export const getHistory = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(HISTORY_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error reading history:', e);
    return [];
  }
};

export const saveHistory = async (bills) => {
  try {
    const jsonValue = JSON.stringify(bills);
    await AsyncStorage.setItem(HISTORY_KEY, jsonValue);
    return true;
  } catch (e) {
    console.error('Error saving history:', e);
    return false;
  }
};

export const addBillToHistory = async (bill) => {
  try {
    const history = await getHistory();
    const updatedHistory = [bill, ...history];
    return await saveHistory(updatedHistory);
  } catch (e) {
    console.error('Error adding bill to history:', e);
    return false;
  }
};

// Clear all data
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([ITEMS_KEY, HISTORY_KEY]);
    return true;
  } catch (e) {
    console.error('Error clearing data:', e);
    return false;
  }
};

// Export all data
export const exportAllData = async () => {
  try {
    const items = await getItems();
    const history = await getHistory();
    return {
      items,
      history,
      exportedAt: new Date().toISOString(),
    };
  } catch (e) {
    console.error('Error exporting data:', e);
    return null;
  }
};

// Import all data
export const importAllData = async (data) => {
  try {
    if (data.items && Array.isArray(data.items)) {
      await saveItems(data.items);
    }
    if (data.history && Array.isArray(data.history)) {
      await saveHistory(data.history);
    }
    return true;
  } catch (e) {
    console.error('Error importing data:', e);
    return false;
  }
};


