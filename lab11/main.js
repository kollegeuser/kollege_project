function findMax(a, b) {
    return a > b ? a : b;
}

console.log("=== Завдання 1: findMax(a, b) ===");
console.log("findMax(10, 25):", findMax(10, 25)); // 25
console.log("findMax(-5, -12):", findMax(-5, -12)); // -5
console.log("findMax(7, 7):", findMax(7, 7)); // 7

const subtract = function(a, b) {
    return a - b;
};

console.log("=== Завдання 2: subtract(a, b) ===");
console.log("subtract(15, 6):", subtract(15, 6)); // 9
console.log("subtract(4, 10):", subtract(4, 10)); // -6


const sqrt = (n) => {
    if (n < 0) {
        return NaN;
    }
    return Math.sqrt(n);
};

console.log("=== Завдання 3: sqrt(n) ===");
console.log("sqrt(16):", sqrt(16)); // 4
console.log("sqrt(2):", sqrt(2)); // ~1.4142
console.log("sqrt(-4):", sqrt(-4)); // NaN


function geometricProgression(n, a, r) {
    if (!Number.isInteger(n) || n <= 0) {
        return 0;
    }
    if (n === 1) {
        return a;
    }
    return a * Math.pow(r, n - 1) + geometricProgression(n - 1, a, r);
}

console.log("=== Завдання 4: geometricProgression(n, a, r) ===");
console.log("geometricProgression(4, 2, 3):", geometricProgression(4, 2, 3)); // 2 + 6 + 18 + 54 = 80
console.log("geometricProgression(5, 1, 0.5):", geometricProgression(5, 1, 0.5)); // 1.9375

function createDivider(divisor) {
    return function(dividend) {
        if (divisor === 0) {
            return Infinity;
        }
        return dividend / divisor;
    };
}

console.log("=== Завдання 5: createDivider(divisor) ===");
const divideByTwo = createDivider(2);
const divideByTen = createDivider(10);
console.log("divideByTwo(20):", divideByTwo(20)); // 10
console.log("divideByTen(85):", divideByTen(85)); // 8.5


function processSet(set, callback) {
    const results = [];
    for (const value of set) {
        results.push(callback(value));
    }
    return results;
}

console.log("=== Завдання 6*: processSet(set, callback) ===");
const numberSet = new Set([1, 2, 3, 4, 5]);
const squaredValues = processSet(numberSet, (item) => item * item);
console.log("Початковий Set:", numberSet);
console.log("Результати колбеку (квадрати):", squaredValues); // [1, 4, 9, 16, 25]