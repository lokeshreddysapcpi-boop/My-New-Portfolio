const text=["SAP CPI Consultant","SAP BTP Integration Expert","Integration Developer"];

let index=0;
let charIndex=0;

function typeEffect(){

let current=text[index];

document.getElementById("typing").textContent=current.substring(0,charIndex);

charIndex++;

if(charIndex>current.length){
index++;
charIndex=0;

if(index>=text.length){
index=0;
}
}

setTimeout(typeEffect,150);
}

typeEffect();


const projects=[

{
title:"Nikola Motors Integration",
desc:"SAP CPI integration connecting S/4HANA with partner systems using REST and SOAP adapters."
},

{
title:"ExxonMobil Integration",
desc:"Developed SAP CPI integrations connecting SAP systems with enterprise applications."
}

];

const container=document.getElementById("project-container");

projects.forEach(project=>{

const card=document.createElement("div");

card.classList.add("project-card");

card.innerHTML=`
<h3>${project.title}</h3>
<p>${project.desc}</p>
`;

container.appendChild(card);

});


function scrollProjects(){
document.getElementById("projects").scrollIntoView({
behavior:"smooth"
});
}


particlesJS("particles-js",{
particles:{
number:{value:80},
size:{value:3},
move:{speed:2},
line_linked:{enable:true}
}
});