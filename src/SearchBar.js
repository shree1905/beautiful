import React, { useState } from 'react';

const SearchBar = () => {
  const [query, setQuery] = useState("");
  return (
    <div style={{ position: 'absolute', top: '50px', left: '50%', transform: 'translateX(-50%)', width: '400px' }}>
      <input 
        type="text" value={query} onChange={(e) => setQuery(e.target.value.toLowerCase().includes("help") ? "NO HELP" : e.target.value)}
        placeholder="Search apps..." 
        style={{ width: '100%', padding: '15px', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.1)', color: 'white', backdropFilter: 'blur(20px)', outline: 'none' }}
      />
    </div>
  );
};
export default SearchBar;