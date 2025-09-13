// function f1(f2){
//     console.log("I f1")
//     return f2();
// }
// f1(f2);
// function f2(){
//     console.log("f2")
// }

// var a = 10;
// let b = 20;
// const c = 30;

// console.log(a)
// console.log(b)
// console.log(c)

// function f1(){
//     var a = 10;
//     console.log(a)
// }

// let a = 20;
// a = 30; // REassign can possible 
// console.log(a)

// const a = 30;
// // a = 20;
// console.log(a)

// let array = [3,2,4,5,6];

// array.forEach((val,index) =>{
//     console.log(val,index)
// })

// array.map(val =>{
//     console.log(val)
// })

// let ob = array.filter(val => {
//     return val % 2 == 0;
// })
// console.log(ob)


// let ob = array.reduce(val => {
//     console.log(val)
//     return val % 2 == 0;
// })
// console.log(ob)

// let ob = array.sort()

// console.log(ob)
// function fun(){
//     let username = "Krishna";
//     function name(){
//         console.log(username)
//     }
//     return name();
// }
// fun();

// let obj1 = {
//     user : "aman",
// }
// // console.log(obj1.__proto__)
// let obj2 = {
//     last : "singh"
// }
// obj1.__proto__ = obj2 // hear I just binding the obj2.

// console.log(obj1.last)
// console.log(obj1.__proto__)
// console.log(this)

// function f1(){
    // this.user = "aman";

// }
// f1()

// let obj = {
//     fn : function(){
//         console.log(this)
//     }
// }
// obj.fn()

// function fun(){
//     console.log(this)
// }

// let obj = new fun()

// function f1(){
//     console.log(this)
// }
// f1.apply()

// const fun = ()=>{}