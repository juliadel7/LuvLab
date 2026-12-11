// =================================
// LUVLAB GAME SYSTEM v2
// =================================


let player = {

love:72,

coin:250,

mochiHappy:80,

days:120

};




// LOAD SAVE

const saved =
localStorage.getItem("luvlab");


if(saved){

player = JSON.parse(saved);

}




function saveGame(){

localStorage.setItem(
"luvlab",
JSON.stringify(player)
);

}







// =================================
// ENTER WORLD
// =================================


function enterWorld(){


document
.getElementById("start-screen")
.style.display="none";


document
.getElementById("game-screen")
.style.display="block";


popup(
"Welcome home ❤️"
);


saveGame();

}









// =================================
// CLOCK
// =================================


function clock(){


let now =
new Date();


let h =
now.getHours();


let m =
now.getMinutes();



if(m < 10){

m="0"+m;

}



let date =
document.querySelector(".date");


if(date){

date.innerHTML =
"🌙 "+h+":"+m;

}


}


setInterval(clock,1000);

clock();









// =================================
// LOVE
// =================================


function updateLove(){


let bar =
document.querySelector(".love-progress");


if(bar){

bar.style.width =
player.love+"%";

}


}



function addLove(amount){


player.love += amount;


if(player.love>100){

player.love=100;

}


updateLove();

saveGame();


}









// =================================
// BUTTON ACTION
// =================================


function hug(){


addLove(5);


popup(
"❤️ Hug +5 Love"
);


}




function feed(){


if(player.coin>=10){


player.coin-=10;


player.mochiHappy+=10;


saveGame();


popup(
"🐱 Mochi is happy!"
);


}

else{


popup(
"Need coins 🪙"
);


}


}





function gift(){


if(player.coin>=50){


player.coin-=50;


addLove(10);


popup(
"🎁 Gift sent +10 Love"
);


}

else{


popup(
"Not enough coins"
);


}


}








// =================================
// POPUP
// =================================


function popup(text){


let box =
document.createElement("div");


box.className =
"popup";


box.innerHTML =
text;



document.body.appendChild(box);



setTimeout(()=>{


box.remove();


},2000);


}








// INIT


updateLove();


console.log(
"LuvLab v2 loaded ❤️"
);
