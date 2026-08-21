/* =========================================================
   JAVASCRIPT PRACTICE SHEET — SOLVED
   Instructions: Read each problem in the comments and write
   your solution directly below it, inside the function.
   Do NOT delete the comments — they are your instructions.
   ========================================================= */


/* =========================================================
   SECTION 1: VARIABLES & BASIC OPERATORS
   ========================================================= */

// 1.1 - Declare two variables, `a` and `b`, assign them numbers,
// and return their sum.
function addTwoNumbers() {
   const a = 5;
   const b = 7;
   return a + b;
 }
 
 // 1.2 - Given a number, return true if it's even, false if odd.
 function isEven(num) {
   return num % 2 === 0;
 }
 
 
 /* =========================================================
    SECTION 2: STRINGS
    ========================================================= */
 
 // 2.1 - Concatenate firstName and lastName into a full name,
 // separated by a space. Example: "John" + "Doe" -> "John Doe"
 function concatNames(firstName, lastName) {
   return `${firstName} ${lastName}`;
 }
 
 // 2.2 - Reverse a given string without using .reverse() directly
 // on a string (hint: convert to array first, or use a loop).
 function reverseString(str) {
   return str.split('').reverse().join('');
 }
 
 // 2.3 - Count how many times a specific character appears in a string.
 // Example: countChar("banana", "a") -> 3
 function countChar(str, char) {
   let count = 0;
   for (let i = 0; i < str.length; i++) {
     if (str[i] === char) count++;
   }
   return count;
 }
 
 // 2.4 - Check if a string is a palindrome (reads the same forwards
 // and backwards). Example: "racecar" -> true
 function isPalindrome(str) {
   const reversed = str.split('').reverse().join('');
   return str === reversed;
 }
 
 // 2.5 - Capitalize the first letter of each word in a sentence.
 // Example: "hello world" -> "Hello World"
 function capitalizeWords(sentence) {
   return sentence
     .split(' ')
     .map(word => word.charAt(0).toUpperCase() + word.slice(1))
     .join(' ');
 }
 
 
 /* =========================================================
    SECTION 3: ARRAYS - LOOPS, MAP, FILTER, REDUCE
    ========================================================= */
 
 // 3.1 - Given an array of numbers, return the sum of all elements
 // using a for loop.
 function sumArrayForLoop(numbers) {
   let sum = 0;
   for (let i = 0; i < numbers.length; i++) {
     sum += numbers[i];
   }
   return sum;
 }
 
 // 3.2 - Given an array of numbers, return the sum of all elements
 // using the .reduce() method.
 function sumArrayReduce(numbers) {
   return numbers.reduce((sum, n) => sum + n, 0);
 }
 
 // 3.3 - Given an array of numbers, return a NEW array where each
 // number is doubled. Use .map().
 // Example: [1, 2, 3] -> [2, 4, 6]
 function doubleNumbers(numbers) {
   return numbers.map(n => n * 2);
 }
 
 // 3.4 - Given an array of numbers, return a NEW array containing
 // only the even numbers. Use .filter().
 // Example: [1, 2, 3, 4, 5, 6] -> [2, 4, 6]
 function filterEvenNumbers(numbers) {
   return numbers.filter(n => n % 2 === 0);
 }
 
 // 3.5 - Given an array of strings, return a NEW array containing
 // only strings longer than 3 characters. Use .filter().
 function filterLongWords(words) {
   return words.filter(word => word.length > 3);
 }
 
 // 3.6 - Combine .filter() and .map(): given an array of numbers,
 // return a new array with only the even numbers, each squared.
 // Example: [1, 2, 3, 4] -> [4, 16]
 function evenNumbersSquared(numbers) {
   return numbers.filter(n => n % 2 === 0).map(n => n * n);
 }
 
 // 3.7 - Find the maximum number in an array WITHOUT using Math.max().
 function findMax(numbers) {
   let max = numbers[0];
   for (let i = 1; i < numbers.length; i++) {
     if (numbers[i] > max) max = numbers[i];
   }
   return max;
 }
 
 // 3.8 - Given an array of objects representing people ({ name, age }),
 // return an array of just their names using .map().
 // Example: [{name:"Ana", age:20}] -> ["Ana"]
 function getNames(people) {
   return people.map(person => person.name);
 }
 
 // 3.9 - Given an array of numbers, use .find() to return the first
 // number greater than a given threshold.
 function findFirstGreaterThan(numbers, threshold) {
   return numbers.find(n => n > threshold);
 }
 
 // 3.10 - Remove duplicate values from an array and return a new array.
 // Example: [1, 2, 2, 3, 3, 3] -> [1, 2, 3]
 function removeDuplicates(numbers) {
   return [...new Set(numbers)];
 }
 
 
 /* =========================================================
    SECTION 4: OBJECTS
    ========================================================= */
 
 
 // 4.1 - Given an object, return an array of its keys.
 function getObjectKeys(obj) {
   return Object.keys(obj);
 }
 
 // 4.2 - Given an object, return an array of its values.
 function getObjectValues(obj) {
   return Object.values(obj);
 }
 
 // 4.3 - Given an array of objects (products) with a "price" property,
 // return the total price using .reduce().
 // Example: [{price: 10}, {price: 20}] -> 30
 function sumProductPrices(products) {
   return products.reduce((total, product) => total + product.price, 0);
 }
 
 
 /* =========================================================
    SECTION 5: FUNCTIONS & LOGIC
    ========================================================= */
 
 // 5.1 - Write a function that returns the factorial of a number.
 // Example: factorial(5) -> 120
 function factorial(n) {
   if (n < 0) return undefined;
   if (n === 0 || n === 1) return 1;
   let result = 1;
   for (let i = 2; i <= n; i++) {
     result *= i;
   }
   return result;
 }
 
 // 5.2 - Write a function that checks if a number is prime.
 function isPrime(num) {
   if (num < 2) return false;
   for (let i = 2; i <= Math.sqrt(num); i++) {
     if (num % i === 0) return false;
   }
   return true;
 }
 
 
 /* =========================================================
    Quick self-test — run this file with `node js-sheet-solved.js`
    to sanity-check every solution above.
    ========================================================= */
 if (typeof require !== 'undefined' && require.main === module) {
   console.log('1.1 addTwoNumbers()          ->', addTwoNumbers());
   console.log('1.2 isEven(4)                ->', isEven(4));
   console.log('1.2 isEven(7)                ->', isEven(7));
   console.log('2.1 concatNames              ->', concatNames('John', 'Doe'));
   console.log('2.2 reverseString("hello")   ->', reverseString('hello'));
   console.log('2.3 countChar("banana","a")  ->', countChar('banana', 'a'));
   console.log('2.4 isPalindrome("racecar")  ->', isPalindrome('racecar'));
   console.log('2.4 isPalindrome("hello")    ->', isPalindrome('hello'));
   console.log('2.5 capitalizeWords          ->', capitalizeWords('hello world'));
   console.log('3.1 sumArrayForLoop          ->', sumArrayForLoop([1, 2, 3, 4]));
   console.log('3.2 sumArrayReduce           ->', sumArrayReduce([1, 2, 3, 4]));
   console.log('3.3 doubleNumbers            ->', doubleNumbers([1, 2, 3]));
   console.log('3.4 filterEvenNumbers        ->', filterEvenNumbers([1, 2, 3, 4, 5, 6]));
   console.log('3.5 filterLongWords          ->', filterLongWords(['a', 'ab', 'abcd', 'abcde']));
   console.log('3.6 evenNumbersSquared       ->', evenNumbersSquared([1, 2, 3, 4]));
   console.log('3.7 findMax                  ->', findMax([3, 7, 2, 9, 4]));
   console.log('3.8 getNames                 ->', getNames([{ name: 'Ana', age: 20 }, { name: 'Sam', age: 30 }]));
   console.log('3.9 findFirstGreaterThan     ->', findFirstGreaterThan([1, 5, 8, 12], 6));
   console.log('3.10 removeDuplicates        ->', removeDuplicates([1, 2, 2, 3, 3, 3]));
   console.log('4.1 getObjectKeys            ->', getObjectKeys({ a: 1, b: 2 }));
   console.log('4.2 getObjectValues          ->', getObjectValues({ a: 1, b: 2 }));
   console.log('4.3 sumProductPrices         ->', sumProductPrices([{ price: 10 }, { price: 20 }]));
   console.log('5.1 factorial(5)             ->', factorial(5));
   console.log('5.2 isPrime(17)              ->', isPrime(17));
   console.log('5.2 isPrime(18)              ->', isPrime(18));
 }
 
 module.exports = {
   addTwoNumbers, isEven, concatNames, reverseString, countChar, isPalindrome,
   capitalizeWords, sumArrayForLoop, sumArrayReduce, doubleNumbers,
   filterEvenNumbers, filterLongWords, evenNumbersSquared, findMax, getNames,
   findFirstGreaterThan, removeDuplicates, getObjectKeys, getObjectValues,
   sumProductPrices, factorial, isPrime
 };