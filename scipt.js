let div1=document.getElementById("div1");
let div2=document.getElementById("div2");
let allDivs=document.querySelectorAll('#container div');
let div4=document.getElementById("div4");
let div5=document.getElementById("div5");
let div6=document.getElementById("div6");
let input_div6=div6=document.getElementById("input_div6");

document.addEventListener('DOMContentLoaded',function(){
    div1.style.backgroundColor="red";
})


//2
div2.addEventListener('click',function(){
    this.style.backgroundColor="green";
})

//3
/* document.addEventListener('click',function(){
    allDivs.forEach(div=>{
        div.classList.toggle('background');
    })
    
}) */

//4
div4.addEventListener('click',function(){
    div4.textContent="Hello";
})

//5
let p=document.createElement('p');
let count=0;
div5.addEventListener('click',function(){
    p.innerHTML=parseInt(count);
    div5.appendChild(p)
    count++;
})

//6
input_div6.addEventListener('change',function(e){
  
   input_div6.style.color="red";
   
})