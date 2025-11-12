import React, { useState } from "react";

function LogicButton()
{
   
    let [isLogined,setLogined]=useState(false);

    let message;
    if(isLogined){
        message="welcome to user page";
    }
    else{
        message="login first";
    }
     let colring={
    backgroundColor: isLogined ? "lightblue" : "lightpink",
    color: "black",
    //height: "100vh",
    // display: "flex",
    // flexDirection: "column",
    // alignItems: "center",
    // justifyContent: "center",
        }
    return(
        <div style={colring}>
           
            <h1>Logic Button here</h1>
            <h1>{message}</h1>
            <button 
            
            onClick={()=>setLogined(!isLogined)}>
                {isLogined?"Log Out":"Log In"}
            </button>
        </div>
    )
}export  default LogicButton;

export function HideMessage()
{
    let [HideMessage,setHideMessage]=useState(false);
    let colri={
    backgroundColor: HideMessage ? "skyblue" : "lightgrey",
    color: "black",
    //height: "100vh",
    // display: "flex",
    // flexDirection: "column",
    // alignItems: "center",
    // justifyContent: "center",
        }
    return(
        <div style={colri}>
            <h1>Short-circuit condition rendering</h1>
            {HideMessage && <p>Hello theju</p>}
            <button onClick={()=>setHideMessage(!HideMessage)}>
                {HideMessage?"HideMessage":"showMessage"}
            </button>
        </div>
    )
}