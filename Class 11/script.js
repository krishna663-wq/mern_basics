// let button = document.getElementById("button")

// button.addEventListener('click' , ()=>{
//     console.log("Clicked")
// })
let Dala = document.getElementById("Dala")
let Dalle = document.getElementById("Dalle")
let Dalu = document.getElementById("Dalu")

Dala.addEventListener('click',()=>{
    console.log("I Dala");
},false)
Dalle.addEventListener('click',(e)=>{
    // e.stopPropagation();
    console.log("I Dalle");
})
Dalu.addEventListener('click',()=>{
    console.log("I Dalu");
})