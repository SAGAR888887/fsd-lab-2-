import React from 'react';

function Contact() {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Contact Us</h1>
      <p>Feel free to reach out via email or social media.</p>
      <div style={{ marginTop: '20px' }}>
        <button style={{
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>
          Send us a Message
        </button>
      </div>
    </div>
  );
}

export default Contact;
