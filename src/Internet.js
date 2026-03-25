import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Globe, AlertCircle } from 'lucide-react';

const SARCASTIC_RESPONSES = [
  "Did you really just ask me that? Honestly, I expected better.",
  "I found 4 billion results, but none of them care about your question.",
  "Error 404: Your query was fundamentally uninteresting.",
  "Why are you asking me? I'm literally just a React component.",
  "I know the exact answer to this, but I'm simply choosing not to tell you.",
  "According to leading experts... you should probably just take a nap.",
  "Wow. Just... wow. I've sent this search query to your mother.",
  "Searching... Searching... Just kidding, I'm watching Netflix.",
  "The internet is closed today for routine maintenance. Go outside.",
  "1 result found: 'No.'",
  "Is this really what you do with your free time?",
  "I translated your search into ancient Sumerian, and it still didn't make sense.",
  "You could have Googled this. But you came to me. That was your first mistake."
];

const Internet = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setResult(null);

    // Fake loading delay to build anticipation
    setTimeout(() => {
      setIsSearching(false);
      const randomResponse = SARCASTIC_RESPONSES[Math.floor(Math.random() * SARCASTIC_RESPONSES.length)];
      setResult({ originalQuery: query, text: randomResponse });
    }, 1500);
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      style={{
        position: 'absolute', top: '15%', left: '20%',
        width: '600px', height: '400px', background: 'rgba(10, 10, 15, 0.8)',
        backdropFilter: 'blur(16px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)',
        color: 'white', zIndex: 1000, boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden'
      }}
    >
      {/* HEADER BROWSER TAB */}
      <div style={{
        background: 'rgba(255,255,255,0.05)', padding: '10px 15px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255,255,255,0.1)', cursor: 'grab'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#94a3b8' }}>
          <Globe size={14} color="#3b82f6" /> Smoogle Search
        </div>
        <X size={16} onClick={onClose} style={{ cursor: 'pointer', color: '#ef4444' }} />
      </div>

      {/* BROWSER BODY */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px', position: 'relative' }}>
        
        <h1 style={{ fontSize: '48px', margin: '0 0 30px 0', background: 'linear-gradient(90deg, #3b82f6, #ef4444, #facc15, #22c55e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: '900', letterSpacing: '-2px' }}>
          Smoogle
        </h1>

        <form onSubmit={handleSearch} style={{ width: '80%', position: 'relative' }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isSearching}
            placeholder="Search for something meaningless..."
            style={{
              width: '100%', padding: '16px 20px 16px 45px', borderRadius: '30px',
              border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.5)',
              color: 'white', fontSize: '16px', outline: 'none',
              boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)', boxSizing: 'border-box'
            }}
          />
          <Search size={20} color="#64748b" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
        </form>

        <div style={{ display: 'flex', gap: '15px', marginTop: '25px' }}>
          <button onClick={handleSearch} disabled={isSearching} style={{
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            padding: '10px 20px', borderRadius: '8px', color: '#e2e8f0', cursor: 'pointer',
            transition: 'all 0.2s', fontSize: '13px'
          }}>
            Smoogle Search
          </button>
          <button onClick={handleSearch} disabled={isSearching} style={{
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            padding: '10px 20px', borderRadius: '8px', color: '#e2e8f0', cursor: 'pointer',
            transition: 'all 0.2s', fontSize: '13px'
          }}>
            I'm Feeling Unlucky
          </button>
        </div>

        {/* LOADING STATE */}
        {isSearching && (
          <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              style={{ width: '30px', height: '30px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: '#3b82f6', borderRadius: '50%' }}
            />
            <p style={{ color: '#64748b', fontSize: '12px', marginTop: '10px' }}>Consulting the void...</p>
          </div>
        )}

        {/* RESULT STATE */}
        <AnimatePresence>
          {result && !isSearching && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                width: '90%', marginTop: '30px', padding: '20px',
                background: 'rgba(255,255,255,0.03)', borderRadius: '12px',
                borderLeft: '4px solid #ef4444', textAlign: 'left'
              }}
            >
              <div style={{ color: '#94a3b8', fontSize: '11px', marginBottom: '8px' }}>
                Showing results for: <span style={{ textDecoration: 'line-through' }}>{result.originalQuery}</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <AlertCircle size={20} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                <p style={{ margin: 0, fontSize: '16px', color: '#f8fafc', lineHeight: '1.5' }}>
                  {result.text}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
};

export default Internet;
