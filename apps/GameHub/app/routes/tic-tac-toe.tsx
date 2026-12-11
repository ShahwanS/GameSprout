import { useEffect, useState } from "react";

const TicTacToe = () => {
  const [grid, setGrid] = useState<string[][]>([
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ])
  const [currentPlayer, setCurrentPlayer] = useState<"X" | "O">("X")
  const [winner, SetWinner] = useState<"X" | "O" | "tie">()

  function handleClick(rowIndex: number, colIndex: number) {
    if (grid[rowIndex][colIndex] !== "") return
    setGrid(prevGrid => {
      const newGrid = [...prevGrid.map((row) => [...row])]
      newGrid[rowIndex][colIndex] = currentPlayer
      return newGrid
    })
    setCurrentPlayer((prevPlayer) => (prevPlayer === "X" ? "O" : "X"))
  }

  useEffect(() => {
    const checkWinner = () => {
      for (let i = 0; i < 3; i++) {
        const row = grid[i]
        if (row[0] === row[1] && row[1] === row[2] && row[0] !== "") return row[0]

        if (grid[0][i] === grid[1][i] && grid[1][i] === grid[2][i] && grid[0][i] !== "") return grid[0][i]
      }
      if (grid[0][0] === grid[1][1] && grid[1][1] === grid[2][2] && grid[0][0] !== "") return grid[0][0]
      if (grid[0][2] === grid[1][1] && grid[1][1] === grid[2][0] && grid[0][2] !== "") return grid[0][2]

      return grid.every(row => row.every(cell => cell !== "")) ? "tie" : undefined;
    }

    const result = checkWinner();
    if (result) {
      SetWinner(result === "tie" ? "tie" : result as "X" | "O");
    }
  }, [grid])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col justify-center items-center">
      {winner && (
        <div className="mb-8 text-4xl font-bold text-white bg-opacity-80 backdrop-blur-sm bg-gray-800 px-8 py-4 rounded-xl">
          {winner === "tie" ? "It's a Tie!" : `Winner: ${winner}`}
        </div>
      )}
      <div className="grid grid-cols-3 gap-6 p-8 bg-opacity-50 backdrop-blur-md bg-gray-800 rounded-2xl shadow-2xl">
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <button
              key={`${rowIndex}-${colIndex}`}
              onClick={() => handleClick(rowIndex, colIndex)}
              className={`
                w-24 h-24 
                flex items-center justify-center 
                text-5xl font-bold
                border-4 border-gray-600 
                rounded-xl
                transition-all duration-200
                ${cell === "" && !winner ? "hover:bg-gray-700 hover:border-gray-500" : ""}
                ${cell === "X" ? "text-blue-400" : "text-red-400"}
                ${winner ? "opacity-80" : ""}
                bg-gray-800
              `}
            >
              {cell}
            </button>
          ))
        )}
      </div>
      {winner && (
        <button
          onClick={() => {
            setGrid([
              ["", "", ""],
              ["", "", ""],
              ["", "", ""],
            ])
            SetWinner(undefined)
            setCurrentPlayer("X")
          }}
          className="mt-8 px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg shadow-lg transition-colors duration-300"
        >
          Restart Game
        </button>
      )}
    </div>
  );
};

export default TicTacToe