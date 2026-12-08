// made a meowScript because every website needs cat sound effects
// this is the first of many soundeffects used on this website... it will be quite hidden from user at first, but after they enjoy the game page, they may come back to the homepage to discover this one as well

function catSound(){
    var meow;
    meow = document.getElementById("sound-meow");
    meow.volume = 0.3;
    meow.play();
}