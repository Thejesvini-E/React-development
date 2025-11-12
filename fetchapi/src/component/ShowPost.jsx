// import React, { useEffect, useState } from "react";
// import { getPost } from "../services/postApi";

// function ShowPost()
// {
//     let [userPost,setuserPost]=useState([]);
//     let [console.error();
//     ,setError]=useState(null);
//     let [loading,setLoading]=useState(true);

//     useEffect(()=>{
//         let fetchData=async()=>{
//            try{
//              let data=await getPost();
//             setuserPost(data);

//            }
//         catch(error);
//         )
//     {
//         setErroe("Failed",error)
//     Finally
//         setLoading(false);
//     }}        
//     fetchData();

// }

//     })
//     if(erroe){
//         return(
//             <p>{erroe}
//             </p>
//         )
//     }
//     if(loading)
//     {
//         return(
//             <p>Loading...</p>
//         )
//     }
//     return(
//         <div>
//             <h1>Post Data</h1>
//             <ul>
//                 {
//                     userPost.map(()=>{
//                         <li key={userPost.id}>
//                             <p>{userPost.id}</p>
//                             <p>{userPost.tittle}</p>
//                             <p>{userPost.body}</p>
//                             </li>
//                     })
//                 }
//             </ul>
//         </div>
//     )
// }

// export default ShowPost

import React, { useEffect, useState } from "react";
import { getPosts } from "../services/postApi";

function ShowPosts(){
    let [userPosts,setUserPosts]= useState([]);
    let [error,setError]= useState(null);
    let[loading,setLoading]=useState(true);

    useEffect(()=>{
        let fetchData = async()=>{
            try{
            let data= await getPosts();
            setUserPosts(data);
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
            <u1>
                {userPosts.map((userPosts)=>(
                    <li key={userPosts.id}>
                        <p>{userPosts.title}  </p>
                        <p>{userPosts.body}</p>
                    </li>
                ))}
            </u1>
        </div>
    )
}
export default ShowPosts;