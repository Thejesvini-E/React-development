import React, { createContext } from "react";

const MessageContext=createContext();

//Step-2 :create context provider to pass 
const MsgProvider=(()=>
{
    let message="  ";
    return(
        MessageContext.Provider 

    )
})
export {MessageContext};
export default MessageContext