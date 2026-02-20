import React, { useState } from "react";

const Card = () => {
  const [num, setNum] = useState(0);

  function increase() {
    setNum(num + 1);
  }

  function decrease() {
    setNum(num - 1);
  }

  function jumpBy5() {
    setNum(num + 5);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white shadow-xl rounded-2xl p-8 w-80 text-center">
        
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          The Number is 
          <span className="text-blue-600 ml-2">{num}</span>
        </h1>

        <div className="flex flex-col gap-3">
          
          <button
            onClick={increase}
            className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition duration-300"
          >
            Increase
          </button>

          <button
            onClick={decrease}
            className="bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition duration-300"
          >
            Decrease
          </button>

          <button
            onClick={jumpBy5}
            className="bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-lg transition duration-300"
          >
            Jump by 5
          </button>

        </div>

      </div>

    </div>
  );
};

export default Card;