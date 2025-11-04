import React, { createContext, useContext, useState, useCallback } from 'react';

const BillContext = createContext();

export const useBill = () => {
  const context = useContext(BillContext);
  if (!context) {
    throw new Error('useBill must be used within a BillProvider');
  }
  return context;
};

export const BillProvider = ({ children }) => {
  const [billItems, setBillItems] = useState([]);
  
  console.log('BillProvider rendering...'); // Debug log

  const addItem = useCallback((item, quantity) => {
    setBillItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex((bi) => bi.id === item.id);
      
      if (existingItemIndex >= 0) {
        // Item already exists, update quantity
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + quantity,
        };
        return updatedItems;
      } else {
        // New item, add it
        return [...prevItems, { ...item, quantity }];
      }
    });
  }, []);

  const removeItem = useCallback((itemId) => {
    setBillItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  }, []);

  const updateItemQuantity = useCallback((itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(itemId);
      return;
    }
    
    setBillItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  }, [removeItem]);

  const clearBill = useCallback(() => {
    setBillItems([]);
  }, []);

  const getTotal = useCallback(() => {
    return billItems.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  }, [billItems]);

  const value = {
    billItems,
    addItem,
    removeItem,
    updateItemQuantity,
    clearBill,
    getTotal,
  };

  return <BillContext.Provider value={value}>{children}</BillContext.Provider>;
};


