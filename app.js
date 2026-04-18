function handleclick(event) {
    let num1 = Number(prompt("Enter first number:"));
    let num2 = Number(prompt("Enter second number:"));

    let operation = event.target.value;
    let result;

    if (operation === "Addition") {
        result = num1 + num2;
    } else if (operation === "Subtraction") {
        result = num1 - num2;
    } else if (operation === "Multiplication") {
        result = num1 * num2;
    } else if (operation === "Division") {
        result = num1 / num2;
    }

    alert("Result: " + result);
}
