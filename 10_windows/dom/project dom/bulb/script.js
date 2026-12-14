var bulb = document.querySelector("#bulb")
var btn =document.querySelector("button")
var flag = 0;
btn.addEventListener("click",function(){
    if(flag == 0){
    console.log("clicked");
    bulb.style.backgroundColor = "yellow";
    flag=1;
    }else{
        console.log("again clicked");
    bulb.style.backgroundColor = "transparent";
    flag = 0;
    }
})
