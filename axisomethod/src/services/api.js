import axios from 'axios';
let Base_Url="http://localhost:3005/users";

//get method
export const getUserData= async () => {
    try{
        let response= await axios.get(Base_Url);
        return  response.data;
    }catch(err)
    {
        console.log("request failed",err)
    }
    
}
//post method
export const sendUserData=async()=>{
    try{
        let response= await axios.post(Base_Url,FormData);
        return  response.data;
    }catch(err)
    {
        console.log("request failed",err)
    }
}