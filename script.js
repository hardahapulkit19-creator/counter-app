let count = 0;

function increase() {
    count++;
    updateDisplay();
}

function decrease() {
    if (count > 0) {
        count--;
        updateDisplay();
    }
    
}

function reset() {
    count = 0;
    updateDisplay();
}
function updateDisplay() {
    let display = document.getElementById("count");
    display.innerText = count;

    if (count > 0) {
        display.style.color = "green";
    } else {
        display.style.color = "black";
    }
}