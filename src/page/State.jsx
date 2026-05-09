import React, { useState } from "react";

const State = () => {
  const [count, setCount] = useState(0);
  const increase = () => {
    setCount(count +1);
  };
  const decrease = () => { 
    if (count ==0 ) return  
    setCount (count -1 )
  }

  return (
    <div className="flex flex-column ml-23 justify-center items-center gap-5 py-13">
         <button
        onClick={decrease}
        className="px-10 py-3 bg-red-600 rounded-5 text-white"
      >
        -
      </button>
      <span> The Count is : {count} </span>
      <button
        onClick={increase}
        className="px-10 py-3 bg-green-600 rounded-5 text-white"
      >
        +
      </button>
      <button
        onClick={subscribe}
        className="px-10 py-3 bg-green-600 rounded-5 text-white"
      >
        Subscribe 
      </button>
    </div>
  );
};

export default State;
