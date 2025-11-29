import React, { createContext, useState, useCallback } from 'react';

export const UIContext = createContext({
  searchQuery: '',
  setSearchQuery: () => {},
  theme: 'dark',
  toggleTheme: () => {},
});

export const UIProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem('chakra-ui-color-mode');
      return stored || 'dark';
    } catch (e) {
      return 'dark';
    }
  });

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('chakra-ui-color-mode', next);
    } catch (e) {}
    if (next === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    setTheme(next);
  }, [theme]);

  return (
    <UIContext.Provider value={{ searchQuery, setSearchQuery, theme, toggleTheme }}>
      {children}
    </UIContext.Provider>
  );
};

export default UIContext;
