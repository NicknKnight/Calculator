//Display input values from 1 to 9
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const num3Input = document.getElementById("num3");
const num4Input = document.getElementById("num4");
const num5Input = document.getElementById("num5");
const num6Input = document.getElementById("num6");
const num7Input = document.getElementById("num7");
const num8Input = document.getElementById("num8");
const num9Input = document.getElementById("num9");

//Input values for calculations
const num1 = parseFloat(num1Input.value);
const num2 = parseFloat(num2Input.value);
const num3 = parseFloat(num3Input.value);
const num4 = parseFloat(num4Input.value);
const num5 = parseFloat(num5Input.value);
const num6 = parseFloat(num6Input.value);
const num7 = parseFloat(num7Input.value);
const num8 = parseFloat(num8Input.value);
const num9 = parseFloat(num9Input.value);


function appendToDisplay(value) {
    const display = document.getElementById("display");
    
    if (display.value === "0") {
        display.value = value;
    } else {
        display.value += value; 
    }
}

num1Input.addEventListener("input", () => {
    displayResult();
});

//Buttons for operations
const addButton = document.getElementById("addButton");
const subtractButton = document.getElementById("subtractButton");
const multiplyButton = document.getElementById("multiplyButton");
const divideButton = document.getElementById("divideButton");
const resultDisplay = document.getElementById("result");




function appendToDisplay(value) {
    const display = document.getElementById("display");

    if(display.value === "clear") {
        display.value = "0";
        return;
    }

    if(display.value === "0" && value !== ".") {
        display.value = value;
    } else {
        display.value += value;
    }

}
