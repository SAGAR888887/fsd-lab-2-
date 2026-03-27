import React from 'react';
import { Link } from 'react-router-dom';
 function Navbar() {
  const buttonStyle = {
    padding: '10px 20px',
    margin: '0 10px',
    textDecoration: 'none',
    color: 'white',
    backgroundColor: '#333',
    borderRadius: '8px',
    display: 'inline-block',
    transition: 'background-color 0.3s',
    fontWeight: 'bold'
  };

  return (
    <nav style={{ padding: '20px', background: '#eee', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      {/* We use Link instead of <a href> to prevent page refresh */}
      <Link to="/" style={buttonStyle}>Home</Link>
      <Link to="/about" style={buttonStyle}>About</Link>
      <Link to="/contact" style={{...buttonStyle, backgroundColor: '#007bff'}}>Contact</Link>
    </nav>
  );
}
 export default Navbar;
