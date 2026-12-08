/* adapted from code on w3 schools https://www.w3schools.com/w3css/w3css_slideshow.asp (accessed 12/08/23) */

var slideIndex = 1;
showDivs(slideIndex);

function plusDivs(n) {
  showDivs(slideIndex += n);
}

function showDivs(n) {
  var i;
  var x = document.getElementsByClassName("zinePage");
  if (n > x.length) {slideIndex = 1}
  if (n < 1) {slideIndex = x.length}
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";  
  }
  x[slideIndex-1].style.display = "block";  
}

function wrongFingers() {
  var sans;
  sans = document.getElementById("sound-sans");
  sans.volume = 0.3;
  sans.play();
}

function correctFingers() {
  var deep;
  deep = document.getElementById("sound-deep");
  deep.volume = 0.4;
  deep.play();
}