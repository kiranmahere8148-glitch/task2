import React from "react";

const GridCell = React.memo(({ id, status }) => {
  const getStatusClass = () => {
    switch (status) {
      case "green":
        return "bg-green-500";
      case "red":
        return "bg-red-600";
      case "blue":
        return "bg-blue-600";
      default:
        return "bg-black";
    }
  };

  return (
    <div
      className={`aspect-square flex items-center justify-center text-white font-bold text-sm ${getStatusClass()}`}
    >
      {id}
    </div>
  );
});

export default GridCell;
