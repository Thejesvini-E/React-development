import React, { useContext } from "react";
import UserDataContext from "../context/userContextApi";
import useUser from "./customhook/userHook";

function Login()
{
    //let{setUser}=useContext(UserDataContext);
    let {setUser}=useUser();
    function handleUserData(){
        setUser({
            name:"theju",
            email:"theju@gamil.com"
        })
    }
    return(
        <div>
            <button onClick={handleUserData}>Login User</button>
        </div>
    )
}
export default Login