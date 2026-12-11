// =====================================
// LUVLAB ENGINE FINAL v1
// =====================================


const defaultData = {

    love:72,

    coins:250,

    mochiHappy:80,

    inventory:[
        "🎀 Ribbon",
        "☕ Coffee",
        "💌 Letter"
    ],

    purchased:[]

};



let gameData =
JSON.parse(
localStorage.getItem("luvLabData")
)
||
defaultData;





function saveData(){

localStorage.setItem(
"luvLabData",
JSON.stringify(gameData)
);

}






// ============================
// START
// ============================


function openGame(){


document
.getElementById("startScreen")
.style.display="none";


document
.getElementById("app")
.style.display="block";


updateUI();


popup(
"Welcome home ❤️"
);


}









// ============================
// NAVIGATION
// ============================


function showPage(page){


document
.querySelectorAll(".page")
.forEach(p=>{

p.classList.remove("active");

});



document
.getElementById(page)
.classList.add("active");


}









// ============================
// LOVE SYSTEM
// ============================


function addLove(amount){


gameData.love += amount;



if(gameData.love>100){

gameData.love=100;

}



saveData();

updateUI();

}




function hug(){

addLove(5);


popup(
"❤️ Hug +5 Love"
);


}








// ============================
// MOCHI
// ============================



function feedMochi(){


if(gameData.coins>=10){


gameData.coins-=10;


gameData.mochiHappy+=10;



if(gameData.mochiHappy>100){

gameData.mochiHappy=100;

}


saveData();


updateUI();


popup(
"🐱 Mochi is happy!"
);



}

else{


popup(
"Need more coins 🪙"
);


}


}





function playMochi(){


gameData.mochiHappy+=5;


if(gameData.mochiHappy>100){

gameData.mochiHappy=100;

}



saveData();


updateUI();



popup(
"🐾 Mochi played!"
);


}









// ============================
// SHOP
// ============================



function buyItem(item){


let price=50;



if(gameData.coins>=price){


gameData.coins-=price;


gameData.purchased.push(item);


gameData.inventory.push(item);



saveData();



updateUI();



popup(
"Bought "+item
);



}

else{


popup(
"Not enough coins"
);



}


}








// ============================
// GIFT
// ============================



function sendGift(){


if(gameData.coins>=30){


gameData.coins-=30;


addLove(8);



popup(
"🎁 Gift sent ❤️"
);



}

else{


popup(
"Need more coins"
);


}



}










// ============================
// UI UPDATE
// ============================


function updateUI(){



let love =
document.getElementById("loveLevel");


let coin =
document.getElementById("coins");



let happy =
document.getElementById("happy");



let bar =
document.getElementById("loveBar");



if(love){

love.innerHTML =
gameData.love+"%";

}



if(coin){

coin.innerHTML =
gameData.coins;

}



if(happy){

happy.innerHTML =
gameData.mochiHappy;

}



if(bar){

bar.style.width =
gameData.love+"%";

}



}








// ============================
// POPUP
// ============================


function popup(text){


let div =
document.createElement("div");


div.className="popup";


div.innerHTML=text;


document.body.appendChild(div);



setTimeout(()=>{

div.remove();

},2000);



}







// INIT


updateUI();


console.log(
"LuvLab loaded ❤️"
);
