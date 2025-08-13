import React, { useState } from 'react';

const Calculator = () => {
  const [display, setDisplay] = useState('');

  const handleClick = (value) => {
    if (value === 'AC') {
      setDisplay('');
    } else if (value === 'DE') {
      setDisplay(display.toString().slice(0, -1));
    } else if (value === '=') {
      try {
        setDisplay(eval(display).toString());
      } catch (error) {
        setDisplay('Error');
      }
    } else {
      setDisplay(display + value);
    }
  };

  const containerStyle = {
    width: '100%',
    minHeight: '100vh',
    background: '#e3f9ff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const calculatorStyle = {
    background: '#3a4452',
    padding: '20px',
    borderRadius: '10px',
    width: '320px', // Fixed width to prevent wrapping
  };

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  };

  const rowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px',
  };

  const buttonStyle = {
    border: '0',
    outline: '0',
    width: '60px',
    height: '60px',
    borderRadius: '10px',
    boxShadow: '-8px -8px 15px rgba(255, 255, 255, 0.1), 5px 5px 15px rgba(0, 0, 0, 0.2)',
    background: 'transparent',
    fontSize: '20px',
    color: '#fff',
    cursor: 'pointer',
  };

  const operatorStyle = {
    ...buttonStyle,
    color: '#33ffd8',
  };

  const equalStyle = {
    ...operatorStyle,
    width: '135px', // Adjusted width for equal button
  };

  const displayStyle = {
    display: 'flex',
    justifyContent: 'flex-end',
    margin: '20px 0',
  };

  const displayInputStyle = {
    textAlign: 'right',
    flex: '1',
    fontSize: '45px',
    boxShadow: 'none',
    border: '0',
    outline: '0',
    background: 'transparent',
    color: '#fff',
    padding: '10px',
  };

  return (
    <div style={{ background: '#e3f9ff', padding: '20px' }}>
    <div className="max-w-md p-6 mx-auto my-8 bg-white rounded-md shadow-lg dark:bg-gray-900">
    <h2 className="mb-4 text-2xl font-bold dark:text-teal-300">
      Calculator
    </h2>
      <div style={calculatorStyle}>
        <form onSubmit={(e) => e.preventDefault()} style={formStyle}>
          <div style={displayStyle}>
            <input 
              type="text" 
              value={display}
              readOnly
              style={displayInputStyle}
            />
          </div>
          <div style={rowStyle}>
            <input type="button" value="AC" onClick={() => handleClick('AC')} style={operatorStyle} />
            <input type="button" value="DE" onClick={() => handleClick('DE')} style={operatorStyle} />
            <input type="button" value="." onClick={() => handleClick('.')} style={operatorStyle} />
            <input type="button" value="/" onClick={() => handleClick('/')} style={operatorStyle} />
          </div>
          <div style={rowStyle}>
            <input type="button" value="7" onClick={() => handleClick('7')} style={buttonStyle} />
            <input type="button" value="8" onClick={() => handleClick('8')} style={buttonStyle} />
            <input type="button" value="9" onClick={() => handleClick('9')} style={buttonStyle} />
            <input type="button" value="*" onClick={() => handleClick('*')} style={operatorStyle} />
          </div>
          <div style={rowStyle}>
            <input type="button" value="4" onClick={() => handleClick('4')} style={buttonStyle} />
            <input type="button" value="5" onClick={() => handleClick('5')} style={buttonStyle} />
            <input type="button" value="6" onClick={() => handleClick('6')} style={buttonStyle} />
            <input type="button" value="-" onClick={() => handleClick('-')} style={operatorStyle} />
          </div>
          <div style={rowStyle}>
            <input type="button" value="1" onClick={() => handleClick('1')} style={buttonStyle} />
            <input type="button" value="2" onClick={() => handleClick('2')} style={buttonStyle} />
            <input type="button" value="3" onClick={() => handleClick('3')} style={buttonStyle} />
            <input type="button" value="+" onClick={() => handleClick('+')} style={operatorStyle} />
          </div>
          <div style={rowStyle}>
            <input type="button" value="00" onClick={() => handleClick('00')} style={buttonStyle} />
            <input type="button" value="0" onClick={() => handleClick('0')} style={buttonStyle} />
            <input type="button" value="=" onClick={() => handleClick('=')} style={equalStyle} />
          </div>
        </form>
      </div>
    </div>
    </div>
  );
};

export default Calculator;