import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const MenuContext = createContext();

export function MenuProvider({ children }) {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMenu = async () => {
    try {
      const response = await axios.get('/api/menu');
      setMenu(response.data);
    } catch (error) {
      console.error('Error fetching menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const addMenuItem = async (item) => {
    try {
      const response = await axios.post('/api/menu', item);
      setMenu(prev => [response.data, ...prev]);
    } catch (error) {
      console.error('Error adding menu item:', error);
    }
  };

  const updateMenuItem = async (id, updates) => {
    try {
      const response = await axios.put(`/api/menu/${id}`, updates);
      setMenu(prev => prev.map(item => item._id === id ? response.data : item));
    } catch (error) {
      console.error('Error updating menu item:', error);
    }
  };

  const deleteMenuItem = async (id) => {
    try {
      await axios.delete(`/api/menu/${id}`);
      setMenu(prev => prev.filter(item => item._id !== id));
    } catch (error) {
      console.error('Error deleting menu item:', error);
    }
  };

  const toggleAvailability = async (id, currentStatus) => {
    // Optimistic update
    const updatedMenu = menu.map(item =>
      item._id === id ? { ...item, isAvailable: !currentStatus } : item
    );
    setMenu(updatedMenu);

    try {
      await axios.patch(`/api/menu/${id}/availability`);
    } catch (err) {
      // Revert on error
      setMenu(menu);
      alert('Failed to update availability. Please try again.');
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  return (
    <MenuContext.Provider value={{
      menu,
      loading,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      toggleAvailability,
      refetchMenu: fetchMenu
    }}>
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
}