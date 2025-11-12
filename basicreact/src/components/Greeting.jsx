import React from "react";

function Greeting({name,user,newArr=[],variable})
{
    
    return(
        <div>
            <h1>My name is :{name}</h1>
            <h1>{user.location}</h1>
            <h2>{user.age}</h2>
            <ul>
                {
                    newArr.map((item,index)=>
                    <li key={index}>{item}</li>)
                }
            </ul>
            <h3>{variable}</h3>
        </div>
    )
}
export default Greeting;