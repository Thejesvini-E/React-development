import React, { useReducer } from "react";
import '../style/Counter.css'

//step2:initialise the state
const initialState={
    count:0
}
//step:3 create reducer function
function reducer(state,action)
{
    switch(action.type){
        case 'increment':
        return {count:state.count+1}

        case 'decrement':
        return {count:state.count-1}

        case 'reset':
        return {count:0}

        default:
            return state;
    }
}

function Counter()
{
    //step1:define use reducer
    let [state,dispatch]=useReducer(reducer,initialState);
    return(
        <div className="theju">
            <h1 className="heading">COUNTER APP</h1>
            <div>
                <h2 >Count:{state.count}</h2>
            </div>
            <div>
                <button onClick={()=>dispatch({type:'increment'})}>Increment</button>
                
                <button onClick={()=>dispatch({type:'decrement'})}>Decrement</button>
               
                <button onClick={()=>dispatch({type:'reset'})}>Reset</button>
           </div>
        </div>
    )
}
export default Counter