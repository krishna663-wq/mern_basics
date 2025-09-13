let sym = Symbol("mysymbol")
let obj = {
    name : "Krishna",
    lastname :"Sharma",
    islogin:true,
    lastlogin : ["Dubai","Banglore","US"],
    fun : function aman(){
        let name="raja"
        console.log(name)
    },
    [sym] : "Sherni"
}
console.log(obj.fun())
// let syn = Symbol("mysymbol")
// let arr = [
//     {
//         id:1,
//         name:"Damodar"
//     },
//     {
//         id:2,
//         name:"Damodar"
//     },
//     {
//         id:3,
//         name:"Damodar"
//     },
// ]

// // for(let i=0;i<obj.length;i++){
// //     console.log(console.log("my name is ${obj[0].name}"))
// // }

// // let i=0
// // do{
// //     console.log(obj[i])
// //     i++;
// // }
// // while(i<obj.length)


// for(const id in obj){
//     console.log(obj[id])
// }

// console.log("break")

// obj.map(val =>{
//     console.log()
// })



// Object.freeze(obj)
// obj.name = "Damodar";
// console.log(obj[sym])
// console.log(typeof obj[sym])
// console.log(obj.lastlogin)
// console.log(obj["islogin"])