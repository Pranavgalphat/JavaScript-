let btn=document.querySelector("#btn")
let fileinput = document.querySelector("#fileinput")
btn.addEventListener("click" ,function(){
    fileinput.click();
})

fileinput.addEventListener("change", function(dats){
    const file = dats.target.files[0];
    if(file){
        btn.textContent =file.name;
    }
})
