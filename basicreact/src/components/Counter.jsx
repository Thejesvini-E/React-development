import React, { useState } from "react";

function Counter()
{
    let[count,setCount]=useState(0);
    function handleIncrease(){
        setCount(count+1);
        console.log("Count Value: ",count);
    }
    return(
        <div>
            <h1>Counter app</h1>
            <h2>Count:</h2>
            <button onClick={handleClick}>increase count</button>
        </div>
    )
}
export default Counter;