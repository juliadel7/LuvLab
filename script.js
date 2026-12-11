// =================================
// LuvLab v0.1
// Core System
// =================================



// CLOCK SYSTEM

function updateTime(){

const now = new Date();


let hour = now.getHours();

let minute = now.getMinutes();


if(minute < 10){

minute = "0" + minute;

}


let time = `${hour}:${minute}`;



document.querySelector(".time").innerHTML =
time + " ❤️";


}



setInterval(updateTime,1000);

updateTime();




// =================================
// LOVE SYSTEM
// =================================


let love = 70;


const loveBar =
document.querySelector(".fill");



function updateLove(){

loveBar.style.width =
love + "%";

}



updateLove();




// slowly increase love

setInterval(()=>{


if(love < 100){

love += 0.1;

updateLove();

}


},5000);






// =================================
// MOOD SYSTEM
// =================================


const moods = [

"Happy 😊",

"Miss You ❤️",

"Excited ✨",

"Sleepy 😴",

"Love You 💕"

];



function randomMood(){


const cards =
document.querySelectorAll(".card span");



cards.forEach(card=>{


let random =
moods[
Math.floor(
Math.random()*moods.length
)
];


card.innerHTML=random;



});


}



setInterval(
randomMood,
10000
);





// =================================
// CHARACTER ANIMATION
// =================================



const characters =
document.querySelectorAll(".character");



characters.forEach(character=>{


character.animate(

[

{
transform:"translateY(0px)"
},

{
transform:"translateY(-8px)"
},

{
transform:"translateY(0px)"
}

],

{

duration:2000,

iterations:Infinity

}


);


});





// =================================
// START MESSAGE
// =================================


console.log(
`
❤️ Welcome to LuvLab ❤️

A Tiny Love Simulator

Version 0.1

Created with love.
`
);
