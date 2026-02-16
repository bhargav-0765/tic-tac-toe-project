let x = document.querySelectorAll(".bhar");
let resbtn = document.querySelector("#reset");
let newbtn = document.querySelectorAll(".new");
let disbtn= document.querySelector("#dis");
let winbtn = document.querySelector("#win");
let drawbtn= document.querySelector("#draw");
let o=false;
let iswin=false;
const patterns=[
    [0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],
     [3,4,5],[6,7,8]
];
let co=0;
x.forEach((e)=> {
e.addEventListener("click",()=>{
    if(o){
    e.innerHTML='o';
    o=false;}
    else{
    e.innerHTML='x';
    o=true;
    }
   e.disabled=true;
   co++;
   for(let pattern of patterns){
    let a=x[pattern[0]].innerText;
    let b=x[pattern[1]].innerText;
    let c=x[pattern[2]].innerText;
       if(a!=""&&b!=""&&c!=""){
        if(a==b && b==c){
            disable();
            iswin=true;
            winbtn.innerText=`Winner is ${a}`;
            disbtn.classList.remove("dis1");
            break;
        }
       }}
          if(co==9 && iswin==false){
         drawbtn.classList.remove("dis2");
          }

})
})
function disable(){
    for(let h of x){
        h.disabled=true;
    }
}
function enable(){
    for(let h of x){
        h.disabled=false;
        h.innerText="";
    }
    o=false;
    disbtn.classList.add("dis1");
    drawbtn.classList.add("dis2");
    co=0;
    iswin=false;
}
resbtn.onclick=()=>{
   enable();
}

newbtn.forEach((btns)=>{
    btns.onclick=()=>{
   enable();
}});
