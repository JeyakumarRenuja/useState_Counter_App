import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div>
        <h1 className="text-5xl font-bold mb-4 text-white">
          Simple Counter App
        </h1>

        <p className="text-xl mb-6 text-center text-white">
          Count: <span className="font-semibold">{count}</span>
        </p>

        <div className="flex justify-between mb-4 gap-5">
          <button
            onClick={() => setCount(count + 1)}
            className="bg-slate-300 text-slate-950 px-4 py-2 rounded-lg hover:bg-green-600"
          >
            Increment
          </button>

          <button
            onClick={() => setCount(count - 1)}
            className="bg-slate-300 text-gray-950 px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Decrement
          </button>
        

          <button
            onClick={() => setCount(0)}
            className="bg-slate-300 text-gray-950 px-10 py-2 rounded-lg hover:bg-gray-600"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
