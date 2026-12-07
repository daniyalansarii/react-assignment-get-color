import React, { useState } from "react";

function App() {
  const [color, setColor] = useState("");

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl bg-white border-2 border-gray-200 rounded-xl shadow-md p-6 sm:p-8 md:p-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-black mb-8">
          Color Previewer
        </h1>

        <input
          type="text"
          placeholder="Enter color in hexadecimal code"
          onChange={(e) => setColor(e.target.value)}
          className="w-full border-2 border-gray-300 rounded-lg px-4 py-4 text-lg sm:text-xl outline-none focus:border-indigo-500 transition-all mb-7"
        />

        <div
          className="w-full h-36 sm:h-40 md:h-44 rounded-md mb-6"
          style={{ backgroundColor: color }}
        ></div>

        <p className="text-center text-lg sm:text-xl md:text-2xl text-black break-all">
          Selected Color : {color || "No Color"}
        </p>
      </div>
    </div>
  );
}

export default App;
