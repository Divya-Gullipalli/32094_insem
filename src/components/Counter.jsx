import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const pageStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    margin: 0,
    backgroundColor: '#f0f0f0', // Optional background for the entire page
  };

  const containerStyle = {
    backgroundColor: '#f4f4f9',
    padding: '20px',
    borderRadius: '8px',
    textAlign: 'center',
    width: '200px',
  };

  const buttonStyle = {
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    margin: '5px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
  };

  const resetButtonStyle = {
    backgroundColor: '#f44336',
  };

  const headingStyle = {
    color: '#333',
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <fieldset>
          <form action=" ">
            <h1 style={headingStyle}>{count}</h1>
            <input
              type="button"
              onClick={() => setCount(count + 1)}
              value="ADD"
              style={buttonStyle}
            />
            <input
              type="button"
              onClick={() => setCount(count - 1)}
              value="SUB"
              style={buttonStyle}
            />
            <input
              type="button"
              onClick={() => setCount(0)}
              value="Reset"
              style={{ ...buttonStyle, ...resetButtonStyle }}
            />
          </form>
        </fieldset>
      </div>
    </div>
  );
}

export default Counter;
