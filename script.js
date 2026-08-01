function add7(sum) {
  return sum + 7;
}
console.log(add7(10));

function multiply(num1, num2) {
  return num1 * num2;
}
console.log(multiply(3, 2));

function capitalize(str) {
  return str[0].toUpperCase() + str.slice(1).toLowerCase();
}
console.log(capitalize("banana"));

function lastLetter(str) {
  return str.at(-1);
}
console.log(lastLetter("Banana"));
