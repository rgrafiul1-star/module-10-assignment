// 1) calculateDifference - returns difference between first and second argument
function calculateDifference(a, b) {
  return a - b;
}
console.log("1) calculateDifference(10, 4):", calculateDifference(10, 4));

// 2) isOdd - returns true if number is odd, false if not
function isOdd(num) {
  return num % 2 !== 0;
}
console.log("2) isOdd(7):", isOdd(7));
console.log("2) isOdd(10):", isOdd(10));

// 3) findMin - returns smallest number in array
function findMin(arr) {
  return Math.min(...arr);
}
console.log("3) findMin([5, 2, 9, 1, 7]):", findMin([5, 2, 9, 1, 7]));

// 4) filterEvenNumbers - returns new array with only even numbers
function filterEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}
console.log("4) filterEvenNumbers([1,2,3,4,5,6]):", filterEvenNumbers([1, 2, 3, 4, 5, 6]));

// 5) sortArrayDescending - returns new array sorted in descending order
function sortArrayDescending(arr) {
  return [...arr].sort((a, b) => b - a);
}
console.log("5) sortArrayDescending([3,1,4,1,5,9]):", sortArrayDescending([3, 1, 4, 1, 5, 9]));

// 6) lowercaseFirstLetter - returns string with first letter lowercased
function lowercaseFirstLetter(str) {
  return str.charAt(0).toLowerCase() + str.slice(1);
}
console.log("6) lowercaseFirstLetter('Hello'):", lowercaseFirstLetter("Hello"));

// 7) findAverage - returns average of all elements
function findAverage(arr) {
  const sum = arr.reduce((total, num) => total + num, 0);
  return sum / arr.length;
}
console.log("7) findAverage([10,20,30,40]):", findAverage([10, 20, 30, 40]));

// 8) isLeapYear - returns true if year is a leap year
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}
console.log("8) isLeapYear(2024):", isLeapYear(2024));
console.log("8) isLeapYear(2023):", isLeapYear(2023));
console.log("8) isLeapYear(2000):", isLeapYear(2000));
