'use strict'
const numberValue = 42;
const stringValue = "JavaScript";
const booleanValue = true;
const arrayValue = ["apple", "banana"];
const user = {
  name: "Ivan",
  age: 20,
};

console.log("1. Значення та їх типи");
console.log("Число:", numberValue, "typeof:", typeof numberValue);
console.log("Рядок:", stringValue, "typeof:", typeof stringValue);
console.log("Boolean:", booleanValue, "typeof:", typeof booleanValue);
console.log("Масив:", arrayValue, "typeof:", typeof arrayValue);
console.log("Це масив:", Array.isArray(arrayValue));
console.log("Об'єкт:", user, "typeof:", typeof user);

console.log("\n2. Присвоєння та мутація");

let primitiveValue = 10;
console.log("Примітив до присвоєння:", primitiveValue);
primitiveValue = 20;
console.log("Примітив після присвоєння:", primitiveValue);

const mutableUser = {
  name: "Ivan",
  age: 20,
};

console.log("Об'єкт до мутації:", mutableUser);
mutableUser.age = 21;
console.log("Об'єкт після мутації:", mutableUser);

console.log("\n3. Форматування числа");

const price = 12.345;
const formattedPrice = price.toFixed(2);
console.log("Результат:", formattedPrice);
console.log("Тип результату:", typeof formattedPrice);

console.log("\n4. Числові граничні випадки");

const invalidNumber = Number("not a number");
console.log("Некоректне число:", invalidNumber);
console.log("Це NaN:", Number.isNaN(invalidNumber));

try {
  console.log(numberValue + 5n);
} catch (error) {
  console.log("Помилка додавання Number і BigInt:", error.name);
}

console.log("\n5. Операція з BigInt");

const bigIntValue = 123n;
const increasedBigInt = bigIntValue + 1n;
console.log("Результат:", increasedBigInt);
console.log("Рівно 124n:", increasedBigInt === 124n);