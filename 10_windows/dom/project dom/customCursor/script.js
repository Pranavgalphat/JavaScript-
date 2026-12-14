var main = document.querySelector("#main")
var curson = document.querySelector(".curson")

main.addEventListener("mousemove",function(dets){
   curson.style.left = dets.x+"px"
   curson.style.top= dets.y+"px"
})