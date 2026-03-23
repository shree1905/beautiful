import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const Window = ({ title, content, onClose }) => {
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });
  return (
    <motion.div drag style={{ width: '350px', height: '250px', backgroundColor: '#1e1e32', borderRadius: '15px', border: '1px solid white', position: 'absolute', top: '25%', left: '35%', zIndex: 100, color: 'white', overflow: 'hidden' }}>
      <div style={{ background: '#323250', padding: '10px', display: 'flex', justifyContent: 'space-between' }}>
        <span>{title}</span>
        <motion.div onMouseEnter={() => setBtnPos({ x: Math.random()*100-50, y: Math.random()*50-25 })} animate={{ x: btnPos.x, y: btnPos.y }} onClick={onClose} style={{ cursor: 'pointer' }}>
          <X size={20} color="red" />
        </motion.div>
      </div>
      <div style={{ padding: '20px' }}>{content}</div>
    </motion.div>
  );
};
export default Window;