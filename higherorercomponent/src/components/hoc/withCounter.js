// import React, { useState } from "react";

// const withCounter=(WrappedComponent)=>
// {
//      let [count,setCount]=useState(0);
//     return(props)=>{
       

//         function handleIncrement()
//         {
//             setCount((prev)=>prev+1)
//         }
//     }
//         return(
//             <WrappedComponent
//              count={count}
//              handleIncrement={handleIncrement} 
//              {...props} />
//         )
    
// }
// export default withCounter

import React, { useState } from "react";

const withCounter = (WrappedComponent) => {
  return function WithCounter(props) {
    const [count, setCount] = useState(0);

    const handleIncrease = () => {
      setCount((prev) => prev + 1);
      console.log("Count Value:", count + 1);
    };

    return (
      <WrappedComponent
        count={count}
        handleIncrease={handleIncrease}
        {...props}
      />
    );
  };
};

export default withCounter;
