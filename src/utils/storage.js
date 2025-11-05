import AsyncStorage from '@react-native-async-storage/async-storage';

const ITEMS_KEY = '@beverage_pos:items';
const HISTORY_KEY = '@beverage_pos:history';
const STOCKS_KEY = '@beverage_pos:stocks';
const STOCK_PAYMENTS_KEY = '@beverage_pos:stock_payments';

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
    await AsyncStorage.multiRemove([ITEMS_KEY, HISTORY_KEY, STOCKS_KEY, STOCK_PAYMENTS_KEY]);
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
    const stocks = await getStocks();
    const stockPayments = await getStockPayments();
    return {
      items,
      history,
      stocks,
      stockPayments,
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
    if (data.stocks && Array.isArray(data.stocks)) {
      await saveStocks(data.stocks);
    }
    if (data.stockPayments && Array.isArray(data.stockPayments)) {
      await saveStockPayments(data.stockPayments);
    }
    return true;
  } catch (e) {
    console.error('Error importing data:', e);
    return false;
  }
};

// Stock items storage
export const getStocks = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STOCKS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error reading stocks:', e);
    return [];
  }
};

export const saveStocks = async (stocks) => {
  try {
    const jsonValue = JSON.stringify(stocks);
    await AsyncStorage.setItem(STOCKS_KEY, jsonValue);
    return true;
  } catch (e) {
    console.error('Error saving stocks:', e);
    return false;
  }
};

// Stock payments storage
export const getStockPayments = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STOCK_PAYMENTS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error reading stock payments:', e);
    return [];
  }
};

export const saveStockPayments = async (payments) => {
  try {
    const jsonValue = JSON.stringify(payments);
    await AsyncStorage.setItem(STOCK_PAYMENTS_KEY, jsonValue);
    return true;
  } catch (e) {
    console.error('Error saving stock payments:', e);
    return false;
  }
};

export const addStockPayment = async (payment) => {
  try {
    const payments = await getStockPayments();
    const updatedPayments = [payment, ...payments];
    return await saveStockPayments(updatedPayments);
  } catch (e) {
    console.error('Error adding stock payment:', e);
    return false;
  }
};


