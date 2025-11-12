import React, { useState } from "react";
import withCounter from "./hoc/withCounter";

function HourCount()
{
    let [count,setCount]=useState(0);

        function handleIncrease(){
            setCount(count+1);
            console.log("Count Value: ",count);
        };
    return(
        <div>
            <h1>Counter App</h1>
            <h2>Count:{count}</h2>
            <button onMouseOver={handleIncrease}>Increment</button>
        </div>
    );
}
export default withCounter(HourCount);