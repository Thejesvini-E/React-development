import React from "react";
import { Link } from "react-router-dom";

function Navbar()
{
    return(
        <div>
            <nav>
                <ul>
                <li>
                    <Link to={'/Home'}>Home</Link>
                </li>
                <li>
                    <Link to={'/About'}>About</Link>
                </li>
                <li>
                    <Link to={'/Contact'}>Contact</Link>
                </li>
                <li>
                    <Link to={'/College'}>College</Link>
                </li>
                 <li>
                    <Link to={'/CollegeDetails'}>College Details</Link>
                </li>
                 <li>
                    <Link to={'/Students'}>Students</Link>
                </li>
                 <li>
                    <Link to={'/Departments'}>Departments</Link>
                </li>
                 <li>
                    <Link to={'/Login'}>Login</Link>
                </li>
            </ul>
            </nav>
        </div>
    )
}
export default Navbar