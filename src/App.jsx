import React, { useState } from 'react'

function App() {
  // State for the board and current player
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  // Handle cell click
  const handleClick = (index) => {
    if (board[index]) return; // Ignore if already filled
    const newBoard = board.slice();
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  // Render a cell
  const renderCell = (index) => (
    <button
      className="cell"
      onClick={() => handleClick(index)}
      style={{
        width: '60px',
        height: '60px',
        fontSize: '2rem',
        margin: '5px',
        cursor: 'pointer'
      }}
    >
      {board[index]}
    </button>
  );

  function restart()
  {
    window.location ="/";
    
  }

  return (
    <>
      <div id="main">
        <h1>Tic tac Toe</h1>
      </div>

      <div id="game" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 70px)', gap: '5px', justifyContent: 'center' }}>
        {Array(9).fill(null).map((_, i) => renderCell(i))}
      </div>

    <button
        onClick={restart}
        style={{
          marginTop: '20px',
          padding: '10px 30px',
          fontSize: '1.2rem',
          backgroundColor: '#1976d2',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          marginLeft : '46%',
        }}
      >
        Restart
      </button>
    </>
  
  )
}

export default App