var addFriend = document.querySelector("h5")
var btn = document.querySelector("#add")
var flag = 0;

btn.addEventListener("click",function(){
    if(flag==0){
        addFriend.innerText = "Friends"
        addFriend.style.color = "green"
        btn.innerHTML = "Remove Friends"
        flag = 1
    }else {
        addFriend.innerText = "Stranger"
        addFriend.style.color = "red"
         btn.innerHTML = "Add friend"
        flag = 0
    }
})