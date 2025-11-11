import React, { useState, useRef, useEffect } from 'react';

function DifferenceDemo() {
  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);

//useEffect
  useEffect(()=>{
    document.title = `You clicked ${stateCount} times`;
  },[stateCount]);


// useState
  const handleStateClick = () => {
    setStateCount(stateCount + 1);
    console.log("useState Count:", stateCount + 1);
  };


// useRef
  const handleRefClick = () => {
    refCount.current += 1;
    console.log("useRef Count:", refCount.current);
  };

  return (

    // useState
    <div>

      <h2>useState Example</h2>
      <p>UI updates when clicked</p>
      <p>Count: {stateCount}</p>
      <button onClick={handleStateClick}>Increase State Count</button>

      <hr/>

    {/* useRef */}
      <h2>useRef Example</h2>   
      <p>UI does NOT update when clicked</p>
      <p>Count: {refCount.current}</p>
      <button onClick={handleRefClick}>Increase Ref Count</button>
    </div>
  );
}

export default DifferenceDemo;

