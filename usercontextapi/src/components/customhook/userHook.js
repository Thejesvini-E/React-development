import React, { useContext } from "react";
import UserDataContext from "../../context/userContextApi";

function useUser()
{
    let context=useContext(UserDataContext);

    return context;//{user,setUser}
}
export default useUser;