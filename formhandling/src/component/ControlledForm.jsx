import React, { useState } from "react";

function ControlledForm()
{
     let [name,Setname]=useState("");
    let[email,Setemail]=useState("");
    //logic for on submit
    function handleSubmit(e)
        {
            e.preventDefault();
            alert(`my name is ${name} and my email is :${email}`) ;
        
        }
    function handleChange(e)
        {
            console.log(e.target.value);
            Setname(e.target.value);
            Setemail(e.target.value);
        }
        function handleChange1(e)
        {
            console.log(e.target.value);
            
            Setemail(e.target.value);
        } 
   
    return(
        
        <div>
            <h1>Controlled Form</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">username</label>
                   
                <input type="text"
                 id="name"
                 placeholder="enter your name"
                 value={name}
                 onChange={handleChange}/>
                <br/>
                <label htmlFor="email">Email:</label>
            
                <input type="email" 
                id="email"
                placeholder="enter your email"
                value={email}
                onChange={handleChange1}/>
                <br/>
                <button type="sumbit">Click</button>

            </form>
        </div>
    )
}
export default ControlledForm