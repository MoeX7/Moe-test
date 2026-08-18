function sayHello() {
  return "Hello!";
}
console.log(sayHello());

function greet(name) {
  return "Hello, " + name;
}
console.log(greet("Moe!"));

function Double(num) {
  return num * 2;
}
console.log(Double(2));

function isEven(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(isEven(7));

function isPositive(num) {
  if (num > 0) {
    return true;
  } else {
    return false;
  }
}
console.log(isPositive(5));

function checkNumber(num) {
  if (num > 0) {
    return "positive";
  } else if (num < 0) {
    return "negative";
  } else {
    return "zero";
  }
}
console.log(checkNumber(-5));

function describeNumber(num) {
  if (isEven(num)) {
    return num + " is even";
  } else {
    return num + " is odd";
  }
}

console.log(describeNumber(2));

function formatName(firstName, lastName) {
  return `Hello ${lastName}, ${firstName}`;
}

console.log(formatName("Jhon", "Doe"));

const double = (num) => num * 2;

console.log(double(5));

const isPOsitive = (num) => {
  if (num > 0) {
    return true;
  } else {
    return false;
  }
};
console.log(isPOsitive(5));

function bigger(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}
console.log(bigger(5, 7));

function biggerOfThree(a, b, c) {
  let first = bigger(a, b);
  return bigger(first, c);
}

console.log(biggerOfThree(2, 3, 4));

function getFarewell(name) {
  return " Goodbye, " + name;
}
console.log(getFarewell("Moe"));

function getGreetingByTime(hour) {
  if (hour < 12) {
    return " Good morning! ";
  } else {
    return " Good afternoon! ";
  }
}
console.log(getGreetingByTime(2));

for (let i = 1; i <= 5; i++) console.log(i);

let fruits = ["apple", "banana", "orange"];
console.log(fruits[1]);

function sumArray(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }
  return total;
}
console.log(sumArray([1, 2, 3, 4, 5]));
