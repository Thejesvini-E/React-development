import React from "react";

function BasicFunction()
{
    let a=10;
    let b="Theju";
    let arr=[5,6,3,222,5];

    let obj={
        name:"juju",
        age:12,
        clg:"Skcet"
    }
    return(
        <div>
            <h1>I am function component</h1>
            <h2>My number is {a}</h2>
            <h2>My name is {b}</h2>
            <h2>My arr value is {arr[3]}</h2>
            <h2>my clg is {obj.clg}</h2>
            
            <ul>
                {
                    arr.map((i,index)=>(
                        <li key={index}>{i}</li>
                    ))
                }
            </ul>
         <h4>value of list of obj</h4>
         <ul>
            {
              Object.keys(obj).map((key)=>(
                <li i={key}>{obj[key]}</li>
              )
            )  
            }
         </ul>
            </div>
    )
}

export default BasicFunction;
