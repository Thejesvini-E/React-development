import React from "react";
import Monitor from "./Monitor";

function Teacher({message})
{
    return(
        <div>
            <p>Teacher component</p>
            <Monitor message={message}/>
        </div>
    )
}export default Teacher;