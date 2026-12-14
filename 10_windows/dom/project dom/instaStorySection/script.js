var arr = [
    {dp:"https://i.pinimg.com/1200x/87/f2/c3/87f2c3b3db75d6948efaf8843412a8e5.jpg",
        story:"https://i.pinimg.com/736x/d5/e3/b1/d5e3b118933de341bc0a0b4f04745bd5.jpg"

},{dp:"https://i.pinimg.com/736x/d2/fb/e6/d2fbe6bc588943eddb864c8ba3707c7b.jpg",
    story:"https://i.pinimg.com/736x/29/a9/de/29a9de8ff6a60c5d5fafcea250733bd4.jpg"
},
{dp:"https://i.pinimg.com/736x/1a/65/1d/1a651d0011e2a129da832a2ac93bd575.jpg",
    story:"https://i.pinimg.com/736x/3e/26/2d/3e262dc490b9cd99b7e923ec9845cb06.jpg"
},
{dp:"https://i.pinimg.com/736x/8b/b8/04/8bb8041d0485d273cc5a908754e6e2da.jpg",
    story:"https://i.pinimg.com/736x/be/96/d4/be96d44959729cafe351cda2728965d1.jpg"
},]

var stories = document.querySelector("#stories")
var clutter =""
arr.forEach(function(elem,idx){
clutter+=`<div class="story">
        <img id = "${idx}"src="${elem.dp}" alt="">
            </div>`
})

stories.innerHTML=clutter

stories.addEventListener("click",function (dets){
document.querySelector("#full-screen").style.display = "block"
document.querySelector("#full-screen").style.backgroundImage =`url(${arr[dets.target.id].story})`
setInterval(function() {
    document.querySelector("#full-screen").style.display = "none"
},2500);
});
