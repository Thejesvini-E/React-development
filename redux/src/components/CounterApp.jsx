import React from "react";
import {useSelector,useDispatch} from "react-redux";
import { decrement, increment, reset } from "../oldredux/Action";
import counterSlice, { Decrement, Increment, Reset } from "../features/counter/CounterSlice";

function CounterApp()
{
    //get count value from redux
    let count=useSelector((state)=>state.counter.count)

    //action perform by reducer
    let dispatch=useDispatch();

    return(
        <div>
            <h1>Counter App</h1>
            <h2>count:{count}</h2>
            <button onClick={()=>dispatch(Increment())}>Increment</button>
            <button onClick={()=>dispatch(Decrement())}>Decrement</button>
            <button onClick={()=>dispatch(Reset())}>Reset</button>
        </div>
    )
}
export default CounterApp