import React, { useState } from 'react';

function PrevState(){

    const [count, setCount] = useState(0);

    const handleClick = () => {
        setCount(prevCount => prevCount + 1)
    }


    return(<>
        <h3>Count: {count}</h3>
        <button onClick={handleClick}>Increase</button>
    </>)
}
export default PrevState;


