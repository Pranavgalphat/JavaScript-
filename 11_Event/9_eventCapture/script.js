let a = document.querySelector(".a");
let b = document.querySelector(".b");
let c = document.querySelector(".c");
let btn = document.querySelector("button");
b.addEventListener("click",function(){
   console.log("b clicked") ;
});
a.addEventListener("click",function(){
   console.log("a clicked") ;
},true);
c.addEventListener("click",function(){
   console.log("c clicked") ;
});
btn.addEventListener("click",function(){
   console.log("btn clicked") ;
});