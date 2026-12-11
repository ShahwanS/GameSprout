import { useEffect, useState } from "react";

const WhackAMole = () => {
  const [grid, setGrid] = useState<string[][]>([
    ["", "", "",""],
    ["", "", "",""],
    ["", "", "",""],
    ["", "", "",""],
  ])
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [clickedCells, setClickedCells] = useState<Set<string>>(new Set())


  function handleClick(rowIndex: number, colIndex: number) {
    if (grid[rowIndex][colIndex] !== "🐹") return
    //if its the same one as the one before it do nothing it must not be the same one before it but we can press it again if another one appears
    const cellKey = `${rowIndex}-${colIndex}`
    if (clickedCells.has(cellKey)) return
    setClickedCells((prev) => new Set(prev).add(cellKey))
    setScore((prevScore) => prevScore + 1)
  }

  useEffect(() => {
    const intervalId = setInterval(() => {
       setClickedCells(new Set()) 
      setGrid((prevGrid) => {
        //clear previous moles
        const clearedGrid = prevGrid.map(row => row.map(() => ""))
        //set new mole
        const newGrid = [...clearedGrid]
        const row = Math.floor(Math.random() * 4)
        const col = Math.floor(Math.random() * 4)
        newGrid[row][col] = "🐹"
        return newGrid
      })
    }, 700)
    return () => clearInterval(intervalId)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col justify-center items-center">
      <div className="mb-8 text-4xl font-bold text-white bg-opacity-80 backdrop-blur-sm bg-gray-800 px-8 py-4 rounded-xl">
        Score: {score}
      </div>
      <div className="grid grid-cols-4 gap-6 p-8 bg-opacity-50 backdrop-blur-md bg-gray-800 rounded-2xl shadow-2xl">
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
               
              `}
            >
              {cell}
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default WhackAMole