// var input = document.querySelector("#form")
var forminput = document.querySelector("#formInput")
let h1 = document.createElement("h1");
forminput.addEventListener("input",function(dats){
    if(dats.data!==null){
    h1.textContent +=dats.data;
    document.body.appendChild(h1)
    console.log(dats.data);
    }
})

// change event 
let sel = document.querySelector("select")
// let h11 = document.createElement("h1");
let h3 = document.querySelector("#h3")
sel.addEventListener("change",function(dats1){
    h3.textContent= `${dats1.target.value} device selected`
    //  h11.textContent =dats1.target.value;
    //  document.body.appendChild(h11)
})  
