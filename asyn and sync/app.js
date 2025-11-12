//sync

// console.log("first line");
// console.log("sec line");
// console.log("third line");


//
// console.log("start");
// setTimeout(function(){
//     console.log("run after 10");

// },0)
// setTimeout(function(){
//     console.log("run after 2");

// },0)

// console.log("end");

let time=0;
let killtime=setInterval(()=>{
time++;
console.log(`${time}`);
if(time===10)
{
    clearInterval(killtime);
}
},2000);