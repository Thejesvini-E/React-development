import React, { useState } from "react";
import {useNavigate} from "react-router-dom"

function Login()
{
    let [userName,setuserName]=useState("");
    let [password,setPassword]=useState("");
    let navigate = useNavigate();
    function handleSubmit(e)
    {
        e.preventDefault();
        if(userName===""||password==="")
        {
            alert("Enter the feild first");
        }
        
        setuserName("");
        setPassword("");
        navigate('/home')
   }
    
    return(
        <div>
            <form  onSubmit={handleSubmit}>
                <input type="text"
                value={userName}
                placeholder="user Name "
                onChange={(e)=>setuserName(e.target.value)}
                />
                <br/>
                <br/>
                <input type="password"
                value={password}
                placeholder="enter password "
                onChange={(e)=>setPassword(e.target.value)}
                /><br/>
                <button type="submit">Login button</button>
            </form>
        </div>
    )
}
export default Login