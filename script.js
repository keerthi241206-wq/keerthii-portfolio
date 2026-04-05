setTimeout(()=>{
document.getElementById("intro").style.display="none";
},2000);

// typing effect
const text="Turning ideas into intelligent digital solutions.";
let i=0;

function typeEffect(){
if(i<text.length){
document.getElementById("typing").innerHTML+=text.charAt(i);
i++;
setTimeout(typeEffect,40);
}
}
typeEffect();

// toggle projects
function toggleProject(id){
let el=document.getElementById(id);
el.style.display = (el.style.display==="block") ? "none" : "block";
}

// scroll animation
const observer = new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
});

document.querySelectorAll(".hidden").forEach(el=>{
observer.observe(el);
});