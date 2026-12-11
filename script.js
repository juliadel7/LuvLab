// ======================================
// LUVLAB GAME ENGINE v1.0
// ======================================


// DATA

let luvData = {

    love:72,

    coins:250,

    mochi:80,

    letters:1

};




// LOAD SAVE

const saved = localStorage.getItem("LuvLabSave");


if(saved){

    luvData = JSON.parse(saved);

}




function save(){

    localStorage.setItem(
        "LuvLabSave",
        JSON.stringify(luvData)
    );

}







// ======================================
// START GAME
// ======================================


function enterWorld(){

    document
    .getElementById("start-screen")
    .style.display="none";


    document
    .getElementById("game-screen")
    .style.display="block";


    message(
        "Welcome to your private world ❤️"
    );


}








// ======================================
// CLOCK
// ======================================


function updateClock(){


    const now = new Date();


    let h = now.getHours();

    let m = now.getMinutes();



    if(m < 10){

        m="0"+m;

    }



    document
    .getElementById("time")
    .innerHTML =
    h + ":" + m;


}


setInterval(
    updateClock,
    1000
);


updateClock();









// ======================================
// LOVE SYSTEM
// ======================================



function updateLove(){


    document
    .querySelector(".bar-fill")
    .style.width =
    luvData.love+"%";



    document
    .querySelector(".love-text strong")
    .innerHTML =
    luvData.love+"%";


}




function addLove(amount){


    luvData.love += amount;


    if(luvData.love > 100){

        luvData.love = 100;

    }



    save();

    updateLove();


}









// ======================================
// ACTION BUTTON
// ======================================



function hug(){


    addLove(5);


    message(
        "❤️ You hugged Federico +5 Love"
    );


}




function feed(){


    if(luvData.coins >= 10){


        luvData.coins -=10;


        luvData.mochi +=10;


        if(luvData.mochi>100){

            luvData.mochi=100;

        }


        save();



        message(
        "🐱 Mochi is happy! -10 coins"
        );


    }

    else{


        message(
        "🪙 Need more coins"
        );


    }


}






function gift(){


    if(luvData.coins >=50){


        luvData.coins-=50;


        addLove(10);



        message(
        "🎁 Gift sent! +10 Love"
        );



    }


    else{


        message(
        "🪙 Not enough coins"
        );


    }


}






function letter(){


    luvData.letters++;


    save();



    message(
    "💌 New love letter saved"
    );


}









// ======================================
// MESSAGE
// ======================================



function message(text){


    let old =
    document.querySelector(".hud-center small");


    if(old){

        old.innerHTML=text;

    }


}









// ======================================
// PASSIVE LOVE
// ======================================


setInterval(()=>{


    if(luvData.love < 100){


        luvData.love +=0.1;


        save();

        updateLove();


    }


},60000);









// INITIAL

updateLove();


console.log(
"❤️ LuvLab v1.0 loaded"
);
