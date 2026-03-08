import { createContext, useContext, useMemo, useState } from 'react';

const RequestContext = createContext(null);

export function RequestProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (item) => {
    setItems((current) => {
      const existing = current.find((entry) => entry.id === item.id);
      if (existing) {
        return current.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + item.quantity, personalization: item.personalization }
            : entry,
        );
      }
      return [...current, item];
    });
  };

  const removeItem = (id) => setItems((current) => current.filter((entry) => entry.id !== id));
  const updateQuantity = (id, quantity) => setItems((current) => current.map((entry) => entry.id === id ? { ...entry, quantity: Math.max(1, quantity) } : entry));
  const clearItems = () => setItems([]);
  const totalItems = useMemo(() => items.reduce((acc, item) => acc + item.quantity, 0), [items]);

  return <RequestContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearItems, totalItems }}>{children}</RequestContext.Provider>;
}

export function useRequest() {
  const context = useContext(RequestContext);
  if (!context) throw new Error('useRequest debe usarse dentro de RequestProvider');
  return context;
}
