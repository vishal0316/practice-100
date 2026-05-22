// Console & Basics
// =======================================================

console.log("Hello Javascript");

console.log("Name: Vishal, Age: 23, City: New Delhi");

console.warn("warning");

console.error("error");

let arr = [1, 2, 3, 4, 5, 6, 7, 8];
console.table(arr);

// Variables
// =======================================================

var StudentName = "Vishal";

var age = 23;
console.log(age);

let pi = Math.PI;
console.log(pi.toFixed(2));

let a;
console.log(a);

let score = 10;
score += 10;
console.log(score);

let fistName = "a";
let LastName = " b";
let FullName = fistName + LastName;
console.log(FullName);

// ## Data Types
// =======================================================
// 1. Create variables of different types
let myString = "Hello, Vishal"; // string
let myNumber = 42; // number
let myBoolean = true; // boolean
let myNull = null; // null
let myUndefined; // undefined

// 2. Check the type of different variables using typeof
console.log(typeof myString); // "string"
console.log(typeof myNumber); // "number"
console.log(typeof myBoolean); // "boolean"
console.log(typeof myNull); // "object" (quirk in JS)
console.log(typeof myUndefined); // "undefined"

// 3. Store your mobile number in a variable and check its type
let myMobile = 9876543210;
console.log(typeof myMobile); // "number"

// 4. Create a variable with value null and check its type
let emptyValue = null;
console.log(typeof emptyValue); // "object" (again, JS quirk)

// 5. Create a bigint number and print it
let bigNum = 123456789012345678901234567890n;
console.log(bigNum); // prints the bigint
console.log(typeof bigNum); // "bigint"

// ##Type Conversion & Coercion
// =======================================================
// 1. Convert the string "50" into a number
let strNum = "50";
let numVal = Number(strNum);
console.log(numVal); // 50
console.log(typeof numVal); // "number"

// 2. Convert the number 100 into a string
let myNum = 100;
let strVal = String(myNum);
console.log(strVal); // "100"
console.log(typeof strVal); // "string"

// 3. Convert "true" into a boolean
let strBool = "true";
let boolVal = strBool === "true"; // simple conversion
console.log(boolVal); // true
console.log(typeof boolVal); // "boolean"

// 4. Check the output of expressions
console.log("5" + 2); // "52"   (string concatenation)
console.log("5" - 2); // 3      (string converted to number)
console.log(true + 1); // 2      (true → 1, then 1+1)

// 5. Convert "123abc" into a number
let invalidNum = "123abc";
let converted = Number(invalidNum);
console.log(converted); // NaN
console.log(typeof converted); // "number" (NaN is still of type number)

// 6. Use parseInt() on "500px"
let parsed = parseInt("500px");
console.log(parsed); // 500
console.log(typeof parsed); // "number"

// Operators
// 1. Add two numbers and print the result
let a = 10,
  b = 5;
console.log(a + b); // 15

// 2. Find the remainder when 25 is divided by 4
console.log(25 % 4); // 1

// 3. Find the square of a number using exponent operator
let num = 6;
console.log(num ** 2); // 36

// 4. Increment a variable using ++
let count = 10;
count++;
console.log(count); // 11

// 5. Decrement a variable using --
count--;
console.log(count); // 10

// 6. Use += operator to increase a variable by 20
let score = 50;
score += 20;
console.log(score); // 70

// 7. Compare two numbers using >, <, >=, <=
let x = 8,
  y = 12;
console.log(x > y); // false
console.log(x < y); // true
console.log(x >= 8); // true
console.log(y <= 12); // true

// 8. Check if two values are strictly equal using ===
console.log(10 === 10); // true
console.log(10 === "10"); // false

// 9. Compare "10" and 10 using both == and ===
console.log("10" == 10); // true  (type coercion)
console.log("10" === 10); // false (strict check)

// 10. Create two boolean variables and test &&, ||, and !
let bool1 = true;
let bool2 = false;

console.log(bool1 && bool2); // false
console.log(bool1 || bool2); // true
console.log(!bool1); // false
console.log(!bool2); // true

// STRINGS
// 1. Create a string and print its length
let myStr = "Hello JavaScript";
console.log(myStr.length); // 16

// 2. Convert a string into uppercase
console.log(myStr.toUpperCase()); // "HELLO JAVASCRIPT"

// 3. Convert a string into lowercase
console.log(myStr.toLowerCase()); // "hello javascript"

// 4. Check if a string includes the word "JavaScript"
console.log(myStr.includes("JavaScript")); // true

// 5. Extract the word "World" from "Hello World"
let greet = "Hello World";
console.log(greet.slice(6)); // "World"

// 6. Replace "apple" with "mango" in a sentence
let sentence = "I like apple";
console.log(sentence.replace("apple", "mango")); // "I like mango"

// 7. Split "HTML,CSS,JS" into an array
let tech = "HTML,CSS,JS";
console.log(tech.split(",")); // ["HTML", "CSS", "JS"]

// 8. Remove extra spaces from a string
let messy = "   Trim me   ";
console.log(messy.trim()); // "Trim me"

// 9. Repeat the word "Hi" 5 times
console.log("Hi".repeat(5)); // "HiHiHiHiHi"

// 10. Print the first character of a string
console.log(myStr.charAt(0)); // "H"

// 11. Use template literals to print
let name = "Vishal";
let age = 25;
console.log(`My name is ${name} and I am ${age} years old.`);
// Output: My name is Vishal and I am 25 years old.

// Numbers & Math
console.log(Math.round(4.7)); // 5
console.log(Math.sqrt(81)); // 9
console.log(Math.max(10, 20, 5, 99)); // 99
console.log(Math.floor(Math.random() * 10) + 1); // random 1–10
console.log(parseInt("99.99")); // 99
console.log(Number.isInteger(25)); // true
console.log((3.141592).toFixed(2)); // "3.14"

// Conditionals
let num = -5;
if (num > 0) console.log("Positive");
else console.log("Negative");

let check = 7;
if (check % 2 === 0) console.log("Even");
else console.log("Odd");

let age = 17;
if (age >= 18) console.log("Eligible to vote");
else console.log("Not eligible");

let a = 10,
  b = 20;
console.log(a > b ? a : b); // largest of two

let x = 15,
  y = 25,
  z = 5;
console.log(Math.max(x, y, z)); // largest of three

let year = 2024;
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0)
  console.log("Leap Year");

let n = 15;
if (n % 3 === 0 && n % 5 === 0) console.log("Divisible by both");

let marks = 72;
if (marks >= 90) console.log("A");
else if (marks >= 75) console.log("B");
else if (marks >= 50) console.log("C");
else console.log("Fail");

let char = "e";
if ("aeiou".includes(char.toLowerCase())) console.log("Vowel");
else console.log("Consonant");

// Calculator using switch
let op = "+",
  num1 = 10,
  num2 = 5;
switch (op) {
  case "+":
    console.log(num1 + num2);
    break;
  case "-":
    console.log(num1 - num2);
    break;
  case "*":
    console.log(num1 * num2);
    break;
  case "/":
    console.log(num1 / num2);
    break;
  default:
    console.log("Invalid operator");
}

// Day name based on number
let day = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid day");
}

// Username & password check
let username = "admin",
  password = "1234";
if (username === "admin" && password === "1234")
  console.log("Login successful");
else console.log("Login failed");

// Truthy & Falsy
// Truthy & Falsy;
console.log(Boolean("")); // false
console.log(Boolean(0)); // false
console.log(Boolean([])); // true

let value = "";
console.log(value ? "Valid" : "Invalid"); // "Invalid"

// Ternary Operator
let numCheck = 8;
console.log(numCheck % 2 === 0 ? "Even" : "Odd");

let ageCheck = 20;
console.log(ageCheck > 18 ? "Adult" : "Minor");

let p = 15,
  q = 25;
console.log(p > q ? p : q);

// Mixed Practice
// Biodata
let name = "Vishal",
  age = 25,
  city = "Delhi";
console.log(`My name is ${name}, I am ${age}, from ${city}.`);

let length = 10,
  width = 5;
console.log("Area:", length * width);

let principal = 1000,
  rate = 5,
  time = 2;
console.log("Simple Interest:", (principal * rate * time) / 100);

let celsius = 30;
console.log("Fahrenheit:", (celsius * 9) / 5 + 32);

let km = 5;
console.log("Meters:", km * 1000);

let s1 = 80,
  s2 = 70,
  s3 = 90,
  s4 = 85,
  s5 = 75;
let total = s1 + s2 + s3 + s4 + s5;
console.log("Total:", total, "Percentage:", total / 5);

let units = 120;
let bill = units * 5; // simple rate
console.log("Electricity Bill:", bill);

let fname = "Vishal",
  birthYear = 2000;
console.log("Username:", fname.toLowerCase() + birthYear);

let str = "JavaScript";
console.log(str.startsWith("J")); // true

let sentence = "Count characters excluding spaces";
console.log(sentence.replace(/\s/g, "").length);

// Logical Thinking
let n1 = 30,
  n2 = 20;
console.log(n1 > n2 ? "n1 greater" : "n2 greater");

let numRange = 25;
console.log(numRange > 10 && numRange < 50 ? "In range" : "Out of range");

let pass = "mypassword";
console.log(pass.length > 8 ? "Strong" : "Weak");

let ageDrive = 19,
  hasLicense = true;
console.log(ageDrive > 18 && hasLicense ? "Can drive" : "Cannot drive");

let numDiv = 6;
if (numDiv % 2 === 0 && numDiv % 3 === 0) console.log("Divisible by both");
else if (numDiv % 2 === 0) console.log("Divisible by 2");
else if (numDiv % 3 === 0) console.log("Divisible by 3");

let hour = 14;
if (hour < 12) console.log("Good Morning");
else if (hour < 18) console.log("Good Afternoon");
else console.log("Good Evening");

let num10 = 30;
console.log(num10 % 10 === 0 ? "Multiple of 10" : "Not multiple");

let price = 100,
  discount = 10;
console.log("Final Price:", price - (price * discount) / 100);

let inStock = true;
console.log(inStock ? "Available" : "Out of stock");

let amount = 1000,
  gst = 18;
console.log("Final Bill:", amount + (amount * gst) / 100);

// Challenge Questions
// Random 4-digit OTP
console.log(Math.floor(1000 + Math.random() * 9000));

// Reverse 3-letter string manually
let strRev = "abc";
console.log(strRev[2] + strRev[1] + strRev[0]);

// Last character of a string
let word = "Hello";
console.log(word[word.length - 1]);

// Uppercase initials
let fullName = "Vishal Kumar";
let initials = fullName
  .split(" ")
  .map((w) => w[0].toUpperCase())
  .join("");
console.log(initials); // "VK"

// Case-insensitive string comparison
let sA = "Hello",
  sB = "hello";
console.log(sA.toLowerCase() === sB.toLowerCase()); // true

// Simple login validation
let u = "user",
  pword = "pass";
if (u === "user" && pword === "pass") console.log("Login success");
else console.log("Login failed");

// Check 2-digit or 3-digit
let numDigits = 123;
if (numDigits >= 10 && numDigits <= 99) console.log("2-digit");
else if (numDigits >= 100 && numDigits <= 999) console.log("3-digit");

// Mini ATM balance checker
let balance = 5000,
  withdraw = 2000;
if (withdraw <= balance) {
  balance -= withdraw;
  console.log("Remaining balance:", balance);
} else console.log("Insufficient funds");

// Traffic light system
let signal = "red";
switch (signal) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Ready");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Invalid");
}

// Marksheet generator
let marks1 = 80,
  marks2 = 70,
  marks3 = 60;
let totalMarks = marks1 + marks2 + marks3;
let percent = totalMarks / 3;
console.log(`Total: ${totalMarks}, Percentage: ${percent}%`);
if (percent >= 90) console.log("Grade A");
else if (percent >= 75) console.log("Grade B");
else if (percent >= 50) console.log("Grade C");
else console.log("Fail");
