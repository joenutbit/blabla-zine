/* Adapted from code found on w3schools (https://www.w3schools.com/howto/howto_js_topnav_responsive.asp accessed on 27/8/23) */

function burgerFunction() {
    var x = document.getElementById("myTopnav");
    if (x.className === "topnav") {
      x.className += " responsive";
    } else {
      x.className = "topnav";
    }
  }

  function cowSound() {
    var cowNotCow;
    cowNotCow = document.getElementById("sound-cownotcow");
    cowNotCow.volume = 0.3;
    cowNotCow.play();
  }