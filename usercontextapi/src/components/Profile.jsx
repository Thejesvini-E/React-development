import React, { useContext } from "react";
import UserDataContext from "../context/userContextApi";
import useUser from "./customhook/userHook";


function Profile()
{
    // let {user,setUser}=useContext(UserDataContext);
    let {user,setUser}=useUser();
    function handleUserLogout()
    {
        setUser(null);
        
    }
    return(
        <div>
            {

                user?(<div>
                    <h1>user Profile</h1>
                    <h3>name:{user.name}</h3>
                    <h3>email:{user.email}</h3>
                    <button onClick={handleUserLogout}>Login</button>
                </div>):<p>Login first!!!!</p>
            }
        </div>
    )
}
export default Profile