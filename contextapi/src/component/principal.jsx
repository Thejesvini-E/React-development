import React from "react";
import Teacher from "./Teacher";

function principal({message})
{
    return (
        <div>
            <p>Principal component</p>
            <Teacher message={message}/>
        </div>
    )
}export default principal