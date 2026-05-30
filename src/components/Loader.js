import React from 'react';
import './Loader.css';

function Loader() {
  return (
    <div className="loader-shell">
      <div className="loader-spinner" />
      <div className="loader-text">Loading notifications...</div>
    </div>
  );
}

export default Loader;
