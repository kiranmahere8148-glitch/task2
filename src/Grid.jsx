import React, { useState, useEffect, useCallback } from "react";
import GridCell from "./GridCell";

const STATIC_CELLS = {
  GREEN: [...Array(10).keys()].map((i) => i + 1).concat([...Array(10).keys()].map((i) => i + 191)),
  BLUE: [12, 22, 33, 44, 55, 64, 67, 73, 82, 92, 104, 115, 125, 134, 137, 148, 159, 163, 168, 172, 184, 186],
};

export default function Grid() {
  const [rows, setRows] = useState(20);
  const [cols, setCols] = useState(10);
  const [gridState, setGridState] = useState([]);
  const [diagonalStep, setDiagonalStep] = useState(-1);
  const [isRunning, setIsRunning] = useState(true);

  // Function to generate grid state dynamically
  const getBaseGridState = useCallback(() => {
    const totalCells = rows * cols;
    const state = [];
    for (let i = 1; i <= totalCells; i++) {
      let status = "default";
      if (STATIC_CELLS.GREEN.includes(i)) {
        status = "green";
      } else if (STATIC_CELLS.BLUE.includes(i)) {
        status = "blue";
      }
      state.push({ id: i, status });
    }
    return state;
  }, [rows, cols]);

  // Initial grid setup
  useEffect(() => {
    setGridState(getBaseGridState());
  }, [getBaseGridState]);

  // Animation effect
  useEffect(() => {
    if (!isRunning) return;

    const animationInterval = setInterval(() => {
      setDiagonalStep((prevStep) => {
        const maxStep = rows + cols - 3; // maximum diagonal steps
        return (prevStep + 1) % (maxStep + 1);
      });
    }, 150);

    return () => clearInterval(animationInterval);
  }, [isRunning, rows, cols]);

  // Update grid state based on diagonal step
  useEffect(() => {
    const newGridState = getBaseGridState().map((cell) => {
      const row = Math.floor((cell.id - 1) / cols);
      const col = (cell.id - 1) % cols;

      if (row + col === diagonalStep) {
        return { ...cell, status: "red" };
      }
      return cell;
    });
    setGridState(newGridState);
  }, [diagonalStep, getBaseGridState, cols]);

  return (
    <div className="flex flex-col gap-4">
      {/* Controls */}
      <div className="flex flex-wrap gap-4 items-center justify-center">
        <button
          className={`px-4 py-2 rounded-2xl font-semibold ${
            isRunning ? "bg-red-600" : "bg-green-600"
          } text-white`}
          onClick={() => setIsRunning((prev) => !prev)}
        >
          {isRunning ? "Stop" : "Start"}
        </button>

        <div className="flex items-center gap-2">
          <label className="text-white text-sm">Rows:</label>
          <input
            type="number"
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
            min={5}
            max={30}
            className="w-16 px-2 py-1 rounded-md bg-gray-800 text-white border border-gray-600"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-white text-sm">Cols:</label>
          <input
            type="number"
            value={cols}
            onChange={(e) => setCols(Number(e.target.value))}
            min={5}
            max={30}
            className="w-16 px-2 py-1 rounded-md bg-gray-800 text-white border border-gray-600"
          />
        </div>
      </div>

      {/* Grid */}
      <div
        className="grid gap-0.5 p-0.5 bg-gray-600 rounded-md"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {gridState.map((cell) => (
          <GridCell key={cell.id} id={cell.id} status={cell.status} />
        ))}
      </div>
    </div>
  );
}
