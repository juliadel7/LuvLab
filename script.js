// =====================================
// LUVLAB FINAL ENGINE
// =====================================


const defaultState = {

    love:72,

    coins:250,

    mochi:80,

    inventory:[
        "🎀 Ribbon",
        "☕ Coffee",
        "💌 Letter"
    ],

    wardrobe:[
        "Cute Outfit"
    ],

    memories:0

};



let state =
JSON.parse(
localStorage.getItem("luvLabSave")
)
||
defaultState;





function save(){

localStorage.setItem(
"luvLabSave",
JSON.stringify(state)
);

}







// ==========================
// START
// ==========================


function openGame(){


document
.getElementById("startScreen")
.style.display="none";


document
.getElementById("app")
.style.display="block";


update();


popup(
"Welcome home ❤️"
);


}









// ==========================
// PAGE NAVIGATION
// ==========================


function showPage(id){


document
.querySelectorAll(".page")
.forEach(page=>{

page.classList.remove("active");

});



let target =
document.getElementById(id);



if(target){

target.classList.add("active");

}



}









// ==========================
// LOVE
// ==========================



function addLove(value){


state.love += value;



if(state.love > 100){

state.love = 100;

}



state.memories++;


save();


update();


}




function hug(){


addLove(5);


popup(
"❤️ Hug +5 Love"
);


}








// ==========================
// MOCHI
// ==========================



function feedMochi(){


if(state.coins < 10){

popup(
"Need coins 🪙"
);

return;

}



state.coins -=10;


state.mochi +=10;



if(state.mochi >100){

state.mochi=100;

}



save();


update();



popup(
"🐱 Mochi loves it!"
);


}





function playMochi(){


state.mochi +=5;



if(state.mochi>100){

state.mochi=100;

}



save();


update();



popup(
"🎾 Mochi is playing!"
);


}










// ==========================
// GIFT
// ==========================



function sendGift(){


if(state.coins < 30){

popup(
"Need more coins 🪙"
);

return;

}



state.coins -=30;


addLove(8);



popup(
"🎁 Gift delivered ❤️"
);


}









// ==========================
// SHOP
// ==========================



function buyItem(item){



let price=50;



if(state.coins < price){

popup(
"Not enough coins"
);

return;

}



state.coins -=price;


state.inventory.push(item);



save();


update();



popup(
"Bought "+item
);



}









// ==========================
// UI UPDATE
// ==========================



function update(){



let love =
document.getElementById(
"loveLevel"
);



let coins =
document.getElementById(
"coins"
);



let happy =
document.getElementById(
"happy"
);



let bar =
document.getElementById(
"loveBar"
);




if(love){

love.innerHTML =
state.love+"%";

}



if(coins){

coins.innerHTML =
state.coins;

}



if(happy){

happy.innerHTML =
state.mochi;

}



if(bar){

bar.style.width =
state.love+"%";

}



}









// ==========================
// POPUP
// ==========================



function popup(text){


let box =
document.createElement("div");


box.className="popup";


box.innerHTML=text;


document.body.appendChild(box);



setTimeout(()=>{

box.remove();

},2000);



}









// ==========================
// DAILY LOVE PASSIVE
// ==========================


setInterval(()=>{


if(state.love < 100){


state.love +=0.1;


save();


update();


}


},60000);









update();


console.log(
"LuvLab Final Engine Loaded ❤️"
);
