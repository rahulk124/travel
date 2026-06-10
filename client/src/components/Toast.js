import React, { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className={`toast ${type}`} role="alert">
      <span style={{ marginRight: '.5rem' }}>{type === 'success' ? '✓' : '✕'}</span>
      {message}
    </div>
  );
}
