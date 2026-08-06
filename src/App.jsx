import React from "react";
import { useState } from "react";

const App = () => {
  const [number, setNumber] = useState(
    "Click the button below to generate a random number",
  );
  const [statusChecker, setStatusChecker] = useState(
    "Cannot be determined yet",
  );

  const [isNumberEven, setIsNumberEven] = useState(false);
  const [timesclicked, setTimesClicked] = useState(0);
  const [storedNumbers, setStoredNumbers] = useState([]);

  function randomNumber() {
    const num = Math.random() * 100;
    const wholeNumber = Math.floor(num);
    setNumber(wholeNumber);
    setTimesClicked((previousValue) => previousValue + 1);
    setStoredNumbers([...storedNumbers, wholeNumber]);

    if (wholeNumber % 2 === 0) {
      setStatusChecker("Even");
      setIsNumberEven(true);
    } else {
      setStatusChecker("Odd");
      setIsNumberEven(false);
    }
    console.log(storedNumbers);
  }

  return (
    <div
      className={`bg-gray-700 min-h-screen flex items-center justify-center transition-all duration-300 text-center text-white font-[zona_pro]`}
    >
      <div className="flex flex-col items-center space-y-6">
        <h1 className="text-2xl ">{number}</h1>
        <button
          onClick={randomNumber}
          className="bg-black  p-4 transition-all duration-300 cursor-pointer hover:bg-black/80 rounded-md"
        >
          Generate Random Number
        </button>
        <p className="text-lg">
          Status:{" "}
          <span
            className={` font-semibold ${isNumberEven ? "text-green-500" : "text-red-500"}`}
          >
            {" "}
            {statusChecker}{" "}
          </span>{" "}
        </p>

        <p className="text-lg">Number of times clicked : {timesclicked} </p>
      </div>
    </div>
  );
};

export default App;
