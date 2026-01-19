import React, { useEffect, useState } from "react";

const App = () => {
  const [counter, setcounter] = useState(0);

  function handleIncrease() {
    setcounter((prev) => prev + 1);
  }
  function handleDerease() {
    setcounter((prev) => Math.max(prev - 1, 0));
  }
  function handleDecreaseFive() {
    setcounter((prev) => Math.max(prev - 5, 0));
  }
  function handleIncreaseFive() {
    setcounter((prev) => prev + 5);
  }

  return (
    <div className="flex-flux flex-col w-full h-screen font-bold text-5xl">
      <h1 className="py-10">Counter App</h1>
      <button
        className="bg-buji flex-flux mb-5 cursor-pointer btn"
        onClick={() => {
          setcounter(0);
        }}
      >
        reset
      </button>
      <div className="flex-flux gap-5 ">
        <p
          className="bg-buji h-20 w-20 flex-flux   cursor-pointer"
          onClick={() => {
            handleDecreaseFive();
          }}
        >
          -5
        </p>
        <p
          className={`bg-buji h-20 w-20 flex-flux   cursor-pointer ${counter === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
          onClick={() => {
            handleDerease();
          }}
        >
          -
        </p>
        <p className="text-9xl flex-flux bg-buji   h-40 w-40 ">{counter}</p>
        <p
          className="bg-buji h-20 w-20 flex-flux  cursor-pointer"
          onClick={() => {
            handleIncrease();
          }}
        >
          +
        </p>
        <p
          className="bg-buji h-20 w-20 flex-flux cursor-pointer"
          onClick={() => {
            handleIncreaseFive();
          }}
        >
          +5
        </p>
      </div>
    </div>
  );
};

export default App;
