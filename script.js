"use strict";

const display = document.querySelector("#display");
const keyboard = document.querySelector("#keyboard");

let operation = [[], [], []];
let operator = false;

keyboard.addEventListener("click", keyPressed);

function keyPressed(event) {
	switch (event.target.value) {
		case "0":
		case "1":
		case "2":
		case "3":
		case "4":
		case "5":
		case "6":
		case "7":
		case "8":
		case "9":
			operator
				? operation[2].push(event.target.value)
				: operation[0].push(event.target.value);
			displayCalculation();
			break;
		case ".":
			if (operator) {
				if (!operation[2].some((number) => number === ".")) {
					operation[2].push(event.target.value);
				}
			} else {
				if (!operation[0].some((number) => number === ".")) {
					operation[0].push(event.target.value);
				}
			}
			displayCalculation();
			break;
		case "+":
		case "-":
		case "X":
		case "/":
			if (!operator) {
				operation[1].push(event.target.value);
				operator = true;
			}
			displayCalculation();
			break;
		case "=":
			if (operator) {
				calculateTotal();
			}
			break;
	}
}

function displayCalculation() {
	display.textContent = `${operation[0].join("")}${operation[1].join("")}${operation[2].join("")}_`;
}

function calculateTotal() {
	let total = 0;
	switch (operation[1].join('')) {
		case '+':
			total = Number(operation[0].join("")) + Number(operation[2].join(""));
			break;
		case '-':
			total = Number(operation[0].join("")) - Number(operation[2].join(""));
			break;
		case 'X':
			total = Number(operation[0].join("")) * Number(operation[2].join(""));
			break;
		case '/':
			total = Number(operation[0].join("")) / Number(operation[2].join(""));
			break;
	}

	display.textContent = `${total}_`;
	operator = false;
	operation = [[], [], []];
}
