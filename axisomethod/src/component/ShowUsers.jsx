import React, { useEffect, useState } from "react";
import { getUserData } from "../services/api";

function ShowUsers()
{
    
let [usersData,setUsersData]= useState([]);
    let [error,setError]= useState(null);
    let[loading,setLoading]=useState(true);

    useEffect(()=>{
        let fetchData = async()=>{
            try{
            let data= await getUserData();
            setUsersData(data);
            }catch(err){
                setError("Failed to get data",err);
            }finally{
                setLoading(false);
            }
        }
         fetchData();
    },[])

    //if error
    if (error){
        return(
            <p>{error}</p>
        )
    }
    //if loading
    if(loading){
        return(
            <p>Loading.......</p>
        )
    }


    return(
        <div>
            <h1>Posts Data</h1>
            <ul>
                {usersData.map((usersData)=>(
                    <li key={usersData.id}>
                        <p>{usersData.name} </p>
                        <p>{usersData.email}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
    
}
export default ShowUsers;