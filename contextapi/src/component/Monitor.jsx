import React from "react";
import Student from "./student";

function Monitor({messsage})
{
    return(
        <div>
            <p>Monitor component</p>
            <Student messsage={messsage}/>
        </div>
    )
}export default Monitor