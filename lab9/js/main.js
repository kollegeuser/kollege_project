// === Завдання 1: Hoisting ===
console.log("--- Завдання 1 ---");

console.log(a); // undefined (var піднімається, але ще не має значення)
var a = 10;

// console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 20;

// console.log(c); // ReferenceError: Cannot access 'c' before initialization
const c = 30;


// === Завдання 2: Область видимості (Scope) ===
console.log("--- Завдання 2 ---");

function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }
  console.log(x); // 5 (var має функціональну область видимості)
  // console.log(y); // ReferenceError: y is not defined (let — блокова область)
  // console.log(z); // ReferenceError: z is not defined (const — блокова область)
}
testScope();


// === Завдання 3: Приведення типів ===
console.log("--- Завдання 3 ---");

console.log(5 + "5");       // "55" (число приводиться до рядка, конкатенація)
console.log("5" - 2);       // 3 (рядок приводиться до числа)
console.log(true + false);  // 1 (1 + 0)
console.log(null + 1);      // 1 (0 + 1)
console.log(undefined + 1); // NaN (undefined не можна перетворити на число)
console.log(0 == false);    // true (нестроге порівняння з приведенням типів)
console.log(0 === false);   // false (строге порівняння: різні типи number і boolean)


// === Завдання 4: Робота з const та Object.freeze() ===
console.log("--- Завдання 4 ---");

const person = {
  name: "John",
  age: 30
};

// Заморожуємо об'єкт, щоб зробити його незмінним (п. 2 завдання)
Object.freeze(person);

person.age = 31;           // Не зміниться через Object.freeze()
person.city = "New York";  // Не додасться через Object.freeze()
console.log(person);       // { name: "John", age: 30 }

// person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable (не спрацює)


// === Завдання 5: Визначення типу даних ===
console.log("--- Завдання 5 ---");

function checkType(value) {
  return typeof value;
}

console.log(checkType(10));      // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null));    // "object"