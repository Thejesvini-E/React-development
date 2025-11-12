import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function College()
{
    return(
        <div>
            <h1>Welcome to College page</h1>
            <nav><NavLink
               to="CollegeDetails"
               style={({isActive})=>({
                color:isActive ?"blue":"red",
                fontWeight:isActive?"normal":"bold",
                textDecoration:isActive?"underline":"none"
               })}>
            </NavLink>
           
            </nav>
             <Outlet/>
        </div>
    )
}
export default College