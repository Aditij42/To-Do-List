let task=document.querySelector("input");
let addtask=document.querySelector("button");
let list=document.querySelector("ul");

addtask.addEventListener("click",function() {
    let item=document.createElement("li")
    item.innerText=task.value;
    list.appendChild(item);
    let dbut=document.createElement("button");
    dbut.classList.add("abc");
    dbut.innerText="Delete";
    item.appendChild(dbut);
    task.value="";
});

// let delbtns=document.querySelectorAll(".abc");
// for (delbtn of delbtns){
//     delbtn.addEventListener("click",function(){
//         let par=this.parentElement;
//         par.remove();
//     });
// }

list.addEventListener("click",function(event){
    if (event.target.nodeName=="BUTTON"){
        event.target.parentElement.remove();
    }
});
