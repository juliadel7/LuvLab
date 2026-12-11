// ===================================
// LUVLAB CORE SYSTEM v1.0
// ===================================



// DEFAULT DATA


let saveData = {


love:72,

coins:125,

mochiEnergy:80,

mochiHappy:90,

moodJulia:"Happy",

moodFede:"Busy",

room:"Cozy Room"


};




// LOAD SAVE


if(localStorage.getItem("luvlab")){


saveData =
JSON.parse(
localStorage.getItem("luvlab")
);


}




function saveGame(){

localStorage.setItem(

"luvlab",

JSON.stringify(saveData)

);

}




// ===================================
// START GAME
// ===================================


function startGame(){


document
.getElementById("splash")
.style.display="none";


document
.getElementById("game")
.style.display="block";


showMessage(
"Welcome to your private world ❤️"
);


saveGame();


}




// ===================================
// CLOCK
// ===================================


function updateClock(){


let now=new Date();


let hour =
now.getHours();


let minute =
now.getMinutes();



if(minute < 10){

minute="0"+minute;

}



document.querySelector(".clock")
.innerHTML =

hour+":"+minute;



}



setInterval(
updateClock,
1000
);


updateClock();







// ===================================
// LOVE SYSTEM
// ===================================



function updateUI(){



document
.getElementById("loveFill")
.style.width =

saveData.love+"%";



document.querySelector(".love-number")
.innerHTML =

"Love Level "
+
Math.floor(saveData.love)
+
"%";



}




function addLove(amount){


saveData.love += amount;


if(saveData.love>100){

saveData.love=100;

}


saveGame();

updateUI();


}





// ===================================
// ACTIONS
// ===================================


function hug(){


addLove(5);


showMessage(
"❤️ Hug Federico! +5 Love"
);


}




function feedMochi(){


saveData.mochiEnergy +=10;


saveData.mochiHappy +=10;


if(saveData.mochiEnergy>100){

saveData.mochiEnergy=100;

}


saveData.coins -=5;


saveGame();



showMessage(
"🐱 Mochi is happy! -5 coins"
);


}






function decorate(){


if(saveData.coins>=50){


saveData.coins-=50;


saveData.room =
"New Cozy Room";


showMessage(
"🏠 Room decorated!"
);


}


else{


showMessage(
"Not enough coins 🪙"
);


}



saveGame();


}






// ===================================
// MESSAGE SYSTEM
// ===================================


function showMessage(text){



let box =
document.querySelector(".status p");



if(box){

box.innerHTML=text;

}


}






// ===================================
// RANDOM MOOD
// ===================================


let moods=[

"Happy 😊",

"Missing You ❤️",

"Excited ✨",

"Sleepy 😴",

"Love You 💕"

];




setInterval(()=>{


let random =

moods[
Math.floor(
Math.random()*moods.length
)
];



saveData.moodJulia=random;


saveGame();



},10000);






// ===================================
// AUTO LOVE DAILY
// ===================================


setInterval(()=>{


if(saveData.love<100){


saveData.love+=0.1;


saveGame();


updateUI();


}


},60000);







// INITIALIZE


updateUI();




// DEBUG


console.log(

"LuvLab v1.0 Loaded ❤️"

);
