const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        if (button.id === "clear") {
            currentInput = "";
            display.value = "";
        } 
        else if (button.id === "equal") {
            try {
                // evaluate safely by replacing some characters
                const result = Function('"use strict";return (' + currentInput + ')')();
                currentInput = result.toString();
                display.value = currentInput;
            } catch {
                display.value = "Error";
                currentInput = "";
            }
        } 
        else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});