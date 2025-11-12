// //promise

// let p1=new Promise((resolve,reject)=>
// {
//     console.log("Promise  sended wait for the request");
    
//     setTimeout(function()
//     {
//         let data="i am the data coming from backend";
//         let error="not able to get the data";
//         reject(error);
//     },2000)
// });

// p1.then(function(data)
// {
//     console.log(data);
// });
// p1.catch(function(error)
// {
//     console.log(error);
// });

//asyn away() to solve the .thenchaining priblem
// async function getData()
// {
//     try{
//         let response= await fetch("https://api.tvmaze.com/search/shows?q=girls");
//             let data=await response.json();
//             return data;
//     }catch(err){
//         console.log(err);
//         throw err;
//     }
// }
// getData().then((result)=>
// {
//     console.log(result);
// });
// //console.log(getData());

//
let arr=[5,6,2,8,9,55,69,112];
let arr2=[121,96,110,528];
//old way
// let ans=arr.concat(arr2);
// console.log(ans);

//spread operator

// let a=[...arr,121,96,110,525];
// console.log(a);

// let obj={
//     name:"thej",
//     age:18,
//     ooru:"pondy"
// }
// let obj2={
//     ...obj,
//     clg:"skcet",
//     father:"elumalai",
//     mother:"bhuvana"
// }
// console.log(obj2);

// let veg=["carrot","tomato","potato"];
// let [first,sec,th]=veg;
// console.log(veg);
let obj={
    name:"thej",
    age:18,
    ooru:"pondy"
}
let {name,age,ooru}=obj;
console.log(name);