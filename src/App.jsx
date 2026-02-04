import { useEffect } from 'react';
import { useCallback } from 'react';
import { useState } from 'react'

function App() {
  const [strLength, setStrLength] = useState(8);
  const [randomStr, setRandomStr] = useState("");
  const [copy, setCopy] = useState(false)
  const str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";

  const subtractHandler = () => {
    if(strLength === 0){
      return;
    }
    setStrLength(strLength-1);
  };

  const additionHandler = () => {
    setStrLength(strLength+1);
  };
  
  const strHandler = useCallback(() => {
    result = "";
    for (let i = 0; i < strLength; i++) {
      const randomStr = Math.floor(Math.random() * str.length);
      result += str[randomStr];
    }
    setRandomStr(result);
  }, [strLength]);

  const copyStrHandler = useCallback(() => {
    if(!randomStr){
      alert("Please generate string ");
      return;
    }
    navigator.clipboard.writeText(randomStr);
    setCopy(true);
    setTimeout(() => setCopy(false),500)
  });

  useEffect(() => {
    strHandler();
  }, [strHandler])

  return (
    <div className="bodyColor min-h-screen flex items-center justify-center p-4">
      <div className="bg-white boxShadow w-full max-w-md sm:max-w-lg lg:max-w-xl p-5 sm:p-6 rounded-2xl shadow-lg">

        <h1 className="text-center text-xl sm:text-2xl font-bold italic mb-6">
          Enter the length of the string
        </h1>

        <div className="flex flex-col sm:flex-row items-center gap-3 mb-5">
          <button
            onClick={subtractHandler}
            className="w-full sm:w-12 h-10 bg-red-500 text-white text-xl rounded-xl"
          >
            -
          </button>

          <input
            type="number"
            value={strLength}
            onChange={(e) => setStrLength((e.target.value))}
            className="w-full text-center border rounded-xl h-10 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={additionHandler}
            className="w-full sm:w-12 h-10 bg-green-500 text-white text-xl rounded-xl"
          >
            +
          </button>
        </div>

        <textarea
          className="w-full border rounded-xl p-3 min-h-[120px] sm:min-h-[150px] resize-none"
          value={randomStr}
          readOnly
          placeholder="Generated string will appear here..."
        />

        <button
          onClick={strHandler}
          className="w-full mt-4 py-2 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
        >
          Generate String
        </button>
        <button
          onClick={copyStrHandler}
          className="w-full mt-4 py-2 rounded-xl bg-yellow-500 text-white font-semibold hover:bg-yellow-600 transition"
        >
          {copy ? "Copied!": "Copy String"}
        </button>
      </div>
    </div>
  )
}

export default App;
