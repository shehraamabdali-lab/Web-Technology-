// STEP 3.1: Access DOM elements
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

// Buttons
const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");

// STEP 3.2: Input validation function
function validateInputs() {
    if (num1.value === "" || num2.value === "") {
        alert("Please enter both numbers");
        return false;
    }
    return true;
}

// STEP 3.3: Event Listeners
addBtn.addEventListener("click", function () {
    if (!validateInputs()) return;

    let sum = Number(num1.value) + Number(num2.value);
    result.innerText = "Result: " + sum;
    console.log("Addition:", sum);
});

subBtn.addEventListener("click", function () {
    if (!validateInputs()) return;

    let diff = Number(num1.value) - Number(num2.value);
    result.innerText = "Result: " + diff;
    console.log("Subtraction:", diff);
});

mulBtn.addEventListener("click", function () {
    if (!validateInputs()) return;

    let product = Number(num1.value) * Number(num2.value);
    result.innerText = "Result: " + product;
    console.log("Multiplication:", product);
});

divBtn.addEventListener("click", function () {
    if (!validateInputs()) return;

    if (Number(num2.value) === 0) {
        alert("Cannot divide by zero");
        return;
    }

    let quotient = Number(num1.value) / Number(num2.value);
    result.innerText = "Result: " + quotient;
    console.log("Division:", quotient);
});
