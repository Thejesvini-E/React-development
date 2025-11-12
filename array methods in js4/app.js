// // push()

// // let arr=[6,85,9.6,1,1,2,2];

// // console.log(arr);
// // arr.push((110),(55),(66),("thj"));
// // console.log(arr);

// //pop()
// // let arr=[6,85,9.6,1,1,2,2];

// // console.log(arr);
// // arr.pop();
// // console.log(arr);

// //shift()

// // let arr=[6,85,9.6,1,1,2,2];

// // console.log(arr);
// // arr.shift();
// // console.log(arr);

// //unshift()

// // let arr=[6,85,9.6,1,1,2,2];

// // console.log(arr);
// // arr.unshift((2));
// // console.log(arr);

// //toString()

// // let arr=["theju","lokii","sembu"];
// // console.log(arr);

// //splice():

// // let arr=[6,85,9.6,1,1,2,2];
// // console.log(arr);
// // arr.splice(2,2,99);
// // console.log(arr);

// //slice()

// // let arr=[5,6,2,9];
// // console.log(arr);
// // let ar=arr.slice(1,3);
// // console.log(ar);




// //higher order function

// // let arr=[5,6,2,2,33,0];
// // arr.forEach(function(i,index){
// //     console.log(`${i}`);
// // });

// let newFliter= Array.filter(item,index)=>{
//     let truevalue=10;
//     if(item <=truevalue)
//     {
//         console.log(`${index}:${item}`);
//         return true;
//     }
//     else{
//         return false;
//     }
// }
// console.log((arr));
// console.log(newFliter);

// let arr = [5, 6, 2, 2, 33, 0];

// let newFilter = arr.filter((item, index) => {
//   let trueValue = 10;

//   if (item <= trueValue) {
//     console.log(`${index}: ${item}`);
//     return true; // keep this item
//   } else {
//     return false; // filter it out
//   }
// });

// console.log("Original array:", arr);
// console.log("Filtered array:", newFilter);


//reduce()

// let arr=[5, 6, 2, 2, 33, 0];

// let ans=arr.reduce((acc,curr)=>
// {
//     return acc+curr;
// },0)
// console.log(ans);