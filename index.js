// detecting click buttons by calling of makesound function

var numberDrum = document.querySelectorAll(".drum").length;
for (var i = 0; i<numberDrum ; i++)
{
    document.querySelectorAll(".drum")[i].addEventListener("click",function(event){
    var alpha = this.innerHTML;
    makeSound(alpha);
    anime(alpha);
});
}

// detecting keyboard press by calling of makesound function
document.addEventListener("keydown", function(event) {
    makeSound(event.key);
    anime(event.key);
});


// function to make sound when key is pressed
function makeSound(key)
{
    switch (key) {
        case "w":
            var tom1 = new Audio ("sounds/tom-1.mp3");
            tom1.play();
        break;
        case "a" :
            var tom2 = new Audio ("sounds/tom-2.mp3");
            tom2.play();
        break;
        case "s" :
            var tom3 = new Audio ("sounds/tom-3.mp3");
            tom3.play();
        break;
        case "d" :
            var tom4 = new Audio ("sounds/tom-4.mp3");
            tom4.play();
        break;
        case "j" :
            var snare = new Audio ("sounds/snare.mp3");
            snare.play();
        break;
        case "k" :
            var crash = new Audio ("sounds/crash.mp3");
            crash.play();
        break;
        case "l" :
            var kick = new Audio ("sounds/kick-bass.mp3");
            kick.play();
        break;
        default :
    }
}
function anime(key2)
{
    let activeButton = document.querySelector("." + key2);
    document.querySelector("."+ key2).classList.add("pressed");
    
    if (activeButton) {
    // Normal glow + scale effect
    activeButton.classList.add("pressed");

    // Create ripple element
    let ripple = document.createElement("span");
    ripple.classList.add("ripple");

    // Get button position
    let rect = activeButton.getBoundingClientRect();
    ripple.style.width = ripple.style.height = Math.max(rect.width, rect.height) + "px";

    // Center ripple in button
    ripple.style.left = (rect.width / 2 - parseInt(ripple.style.width) / 2) + "px";
    ripple.style.top = (rect.height / 2 - parseInt(ripple.style.height) / 2) + "px";

    // Add ripple to button
    activeButton.appendChild(ripple);

    // Remove ripple after animation
    setTimeout(function(){
        ripple.remove();
        document.querySelector("."+ key2).classList.remove("pressed");
    },300);
  }
}


