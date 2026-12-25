// src/components/SearchBar.js

import  { useState } from 'react';

import { useNavigate } from 'react-router-dom';
import './SearchBar.css';


function SearchBar() {
  const [query, setQuery] = useState('');
 const navigate = useNavigate();

  const handleSearch = () => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      return;
    }
    navigate(`/search-results?query=${encodeURIComponent(trimmedQuery)}`);
    
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="search-bar-container">
      <input
        type="text"
        placeholder="Search for a game..."
        aria-label="Search for a game"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button onClick={handleSearch}>Search</button>
      
    </div>
  );
}

export default SearchBar;

