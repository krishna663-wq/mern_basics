// let pro = new Promise((resolve,reject)=>{
//     let a = 21;
//     if(a%2==0){
//         resolve("Resolved")
//     }else{
//         reject("rejected")
//     }
// }).then((val)=>{
//     console.log(val)
// }).catch((error)=>{
//     console.log(error)
// })
// pro.then((val)=>{
//     console.log(val)
// }).catch((error)=>{
//     console.log(error)
// })

// set timeout systex
// function fun(){
//     console.log("Hello")
//     setTimeout(()=>{
//         console.log("How r u");
//     }, 3000)
//     console.log("Fine");
// }
// fun();

// set interval

// function fun(){
//     console.log("Hello")
//     let interval = setInterval(()=>{
//         console.log("I love You")
//     },3000)
//     setTimeout(()=>{
//         clearInterval(interval);
//     },10000)
//     clearTimeout(interval);
//     console.log("Fine")
// }
// fun();


// API calls
// async function f1(){
//     fetch("https://api.github.com/users/aman220").then((response)=>{
//         if(response.ok){
//             return response.json();
//         }
//     }).then((data)=>{
//         console.log(data)
//     }).catch((error)=>{
//         console.log(error)
//     })
// }
// f1();
// another type of api
// let userdata = "Hello";
// async function f1(){
//     fetch("https://api.github.com/users/aman220").then((response)=>{
//         if(response.ok){
//             return response.json();
//         }
//     }).then((data)=>{
//         userdata = data;
//         console.log(userdata)
//     }).catch((error)=>{
//         console.log(error)
//     })
// }
// f1();

// setTimeout(()=>{
//     console.log(userdata);
// },4000)
// console.log

let obj = {
    username : "Krishna",
    pass : "1234",
    islogin:true
}
// let {username:name,pass : pass} = obj;
let (username,password,lastlogin="mathura",)
console.log(name)