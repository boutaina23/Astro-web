const btncontainer = document.querySelectorAll(".btn-container");
const tabelle= document.querySelector("#tabelle");
const menu = document.querySelector(".container1");
const bar1 = document.getElementsByClassName("bar1");



menu.addEventListener("click",()=>{
    if(tabelle.style.display=="none"){
        tabelle.style.display= "block";
    }
    else{
        tabelle.style.display= "none";
    }
    menu.classList.toggle("change");
});


if(innerWidth<1104){
    for(let i =0;i<btncontainer.length;i++){
        btncontainer[i].style.fontSize = "1.1em";}
      }
   
else if(innerWidth>1104){
    for(let i =0;i<btncontainer.length;i++){
        btncontainer[i].style.fontSize = "1.3em";
}}

if (innerWidth<490){
    document.querySelector("h1").style.fontSize= "1.9em";
}
else{
    document.querySelector("h1").style.fontSize= "2.8em";
}
