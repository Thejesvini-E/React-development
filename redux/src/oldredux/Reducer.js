//logic for reducer function

//step1:initialise
let initialState={
    count:0
}
const CounterReducer=(state=initialState,action)=>{
    switch(action.type)
    {
        case "increment":
            return{count:state.count+1};
            
        case "decrement":
            return{count:state.count-1};
            
        case "reset":
            return{count:0};

        default:
            return state;
    }
}
export default CounterReducer;