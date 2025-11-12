// let Base_url="https://jsonplaceholder.typicode.com/posts";

// //get request

// export const getPost= async()=>{
//     try{
//         let response=await fetch(Base_url,{
//     method 'GET'
//     });
    
//     let data=await response.json();
//     return data;
//     }
//     //convert the new data into file
// catch(error){
//     console.log("error from api,"+error);
//     throw error;
//     }
// }

let Base_Url ="https://jsonplaceholder.typicode.com/posts";

//get request

export const getPosts = async ()=>{
    try{
    let response= await fetch(Base_Url,{
        method:"GET"
    });

    //CONVERT THE META DATA INTO FULL DATA AND ALSO COVERT json Data
    //into a JS object
    let data = await response.json();
    return data;
}catch(error){
    console.log("error from api,"+error);
    throw error;
}
}

export let sendPosts=async(formData)=>{
    try{
        let response=await fetch(Base_Url,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(formData)
    })
    let data=await response.json();
    return data;
}catch(error){
    console.log("error from api,"+error);
    throw error;
}
}