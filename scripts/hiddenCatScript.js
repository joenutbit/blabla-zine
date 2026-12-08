var catRevealer = document.getElementById("cat-revealer");

//display hidden elements (written in html file) when mouse hovers over relevant button and then remove it when the mouse moves away from the button
function removeMessageOne(){
    document.getElementById("hidden-cat").style.display='none';
};

function displayMessageOne(){
    document.getElementById("hidden-cat").style.display='inline';
};

catRevealer.addEventListener("mouseout", removeMessageOne);
catRevealer.addEventListener("mouseover", displayMessageOne);


//sound effects for game page
function squeakSound(){
    var squeak;
    squeak = document.getElementById("sound-squeak");
    squeak.volume = 0.4;
    squeak.play();
}

function windowSound(){
    var boom;
    boom = document.getElementById("sound-boom");
    boom.volume = 0.3;
    boom.play();
}

function somethingDiedSound(){
    var somethingDied;
    somethingDied = document.getElementById("sound-something-died");
    somethingDied.volume = 0.3;
    somethingDied.play();
}