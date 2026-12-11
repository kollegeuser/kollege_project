console.log("=== Завдання 1: Шахова матриця n*n ===");

let n1 = parseInt(prompt("Завдання 1. Введіть розмір матриці n:"));

if (!isNaN(n1) && n1 > 0) {
    let matrix = "";
    for (let i = 0; i < n1; i++) {
        let row = "";
        for (let j = 0; j < n1; j++) {
            // Якщо сума індексів парна — ставимо 1, якщо непарна — 0
            row += ((i + j) % 2 === 0 ? "1" : "0") + " ";
        }
        matrix += row.trim() + "\n";
    }
    console.log(matrix);
} else {
    console.log("Помилка: введено некоректне значення n.");
}


console.log("=== Завдання 2: Числовий ряд та сума ===");

let a = parseFloat(prompt("Завдання 2. Введіть перший елемент (a):"));
let r = parseFloat(prompt("Завдання 2. Введіть співвідношення (r):"));
let n2 = parseInt(prompt("Завдання 2. Введіть кількість членів (n):"));

if (!isNaN(a) && !isNaN(r) && !isNaN(n2) && n2 > 0) {
    let sum = 0;
    let series = [];

    for (let i = 0; i < n2; i++) {
        let term = a * Math.pow(r, i);
        series.push(term);
        sum += term;
    }

    console.log("Числовий ряд: " + series.join(" + "));
    console.log("Сума ряду (S) = " + sum);
} else {
    console.log("Помилка: перевірте правильність введених чисел (n має бути > 0).");
}


console.log("=== Завдання 3: Калькулятор у циклі while(true) ===");

while (true) {
    let operation = prompt("Завдання 3. Введіть операцію (+, -, *, /, %) або 'end' для виходу:");

    // Перевірка на вихід (враховуємо натискання Скасувати/null або введення 'end')
    if (operation === null || operation.trim().toLowerCase() === "end") {
        console.log("Роботу калькулятора завершено.");
        alert("Роботу калькулятора завершено.");
        break;
    }

    let num1 = parseFloat(prompt("Введіть перше число:"));
    let num2 = parseFloat(prompt("Введіть друге число:"));

    if (isNaN(num1) || isNaN(num2)) {
        alert("Помилка: потрібно ввести коректні числа!");
        continue;
    }

    let result;
    let validOperation = true;

    switch (operation.trim()) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            if (num2 === 0) {
                alert("Помилка: ділення на нуль неможливе!");
                validOperation = false;
            } else {
                result = num1 / num2;
            }
            break;
        case "%":
            if (num2 === 0) {
                alert("Помилка: ділення на нуль неможливе!");
                validOperation = false;
            } else {
                result = num1 % num2;
            }
            break;
        default:
            alert("Невідома операція! Доступні: +, -, *, /, % або end.");
            validOperation = false;
    }

    if (validOperation) {
        let output = `${num1} ${operation.trim()} ${num2} = ${result}`;
        console.log(output);
        alert(output);
    }
}