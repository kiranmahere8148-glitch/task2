import React from "react";
import Grid from "./Grid";

export default function App() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-3xl mx-auto">
        <Grid />
      </div>
    </div>
  );
}
