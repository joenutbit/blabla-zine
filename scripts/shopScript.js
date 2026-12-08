/* code adapted from w3 schools 'how to filter elements' tutorial https://www.w3schools.com/howto/howto_js_filter_elements.asp (accessed on 2/8/23) */

filterSelection("all")
function filterSelection(c) {
  var x, i;
  x = document.getElementsByClassName("filterDiv");
  if (c == "all") c = "";
  for (i = 0; i < x.length; i++) {
    w3RemoveClass(x[i], "show");
    if (x[i].className.indexOf(c) > -1) w3AddClass(x[i], "show");
  }
}

function w3AddClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    if (arr1.indexOf(arr2[i]) == -1) {element.className += " " + arr2[i];}
  }
}

function w3RemoveClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    while (arr1.indexOf(arr2[i]) > -1) {
      arr1.splice(arr1.indexOf(arr2[i]), 1);     
    }
  }
  element.className = arr1.join(" ");
}

// Add active class to the current button (highlight it)
//JT changed current[0] to current[1] because function was calling the wrong element of the array and all filter buttons were staying highlighted because 'active' wasn't being replaced on the previous element (i.e. current[1])
var btnContainer = document.getElementById("blinkyFilterBtnContainer");
var btns = btnContainer.getElementsByClassName("blinkyBtn");
for (var i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function(){
    var current = document.getElementsByClassName("active");
    current[1].className = current[1].className.replace(" active", "");
    this.className += " active";
  });
}

//used event listener to find 'right click' to make sound for this special GIF, unlike on most other pages where simple onclick HTML events can be called
//help taken from here to learn which number the event needs to be: https://stackoverflow.com/questions/17859051/can-i-handle-a-right-click-event-on-an-html-button-element 
document.getElementById("rightClickMe").onmousedown = function(event) {
  if (event.which == 3) {
        let rightSound;
        rightSound = document.getElementById("sound-savepoint");
        rightSound.volume = 0.3;
        rightSound.play();
  }
}

