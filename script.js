function update(){

document.getElementById("love").innerHTML =
gameData.player.love;


document.getElementById("coins").innerHTML =
gameData.player.coins;


document.getElementById("playerName").innerHTML =
gameData.player.name;


}



function increaseLove(){

gameData.player.love +=5;


gameData.player.coins +=10;


document.getElementById("message").innerHTML =
"❤️ You hugged Federico! +5 Love";


update();

}





function feedMochi(){


gameData.pet.energy +=10;

gameData.pet.happiness +=10;


document.getElementById("message").innerHTML =
"🐱 Mochi is happy!";


}




function decorate(){


gameData.room.furniture.push("🌸 Flower");


document.getElementById("message").innerHTML =
"🏠 Room decorated!";


}







function clock(){

let now = new Date();


document.getElementById("clock").innerHTML =
now.toLocaleTimeString([],{

hour:"2-digit",

minute:"2-digit"

});


}


setInterval(clock,1000);


update();

clock();
