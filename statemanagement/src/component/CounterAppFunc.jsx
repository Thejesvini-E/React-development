import React, { useState } from "react";

function CounterAppFunc()
{
    let [count,setCount]=useState(2)

    function handleIncrement()
    {
        // setCount(count+1);
        setCount((prev)=>prev+10);
    }
    function handleDec()
    {
        setCount(count-1);
    }
    return(
        <div>
            <h1>Functional Counter App
            </h1>
            <h2>Count:{count}</h2>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDec}>Dec</button>
        </div>
    )
}
export default CounterAppFunc;