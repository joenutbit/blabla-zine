//This code is adapted from web development lecture 7.3.5 and makes the font size of text change (for accessibility)
//NOTE that this does not affect the font size changer buttons themselves, nor the navigation menu text, as we want these to remain unchanged

document.getElementById("smallA").onclick = function()
{changeSize("small")};

document.getElementById("mediumA").onclick = function()
{changeSize("medium")};

document.getElementById("largeA").onclick = function()
{changeSize("large")};

function changeSize(c){
    document.getElementsByTagName("body")[0].className=c;
}