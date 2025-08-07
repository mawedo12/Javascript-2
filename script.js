// =======================================
// STRING MANIPULATION FUNCTIONS
// =======================================

/**
 * Reverses a given string
 * @param {string} str - The string to reverse
 * @returns {string} The reversed string
 */
function reverseString(str) {
    return str.split('').reverse().join('');
}

/**
 * Counts the number of characters in a string
 * @param {string} str - The string to count characters for
 * @returns {number} The number of characters
 */
function countCharacters(str) {
    return str.length;
}

/**
 * Capitalizes the first letter of each word in a sentence
 * @param {string} sentence - The sentence to capitalize
 * @returns {string} The sentence with capitalized words
 */
function capitalizeWords(sentence) {
    return sentence.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');
}

// =======================================
// ARRAY FUNCTIONS
// =======================================

/**
 * Finds the maximum value in an array of numbers
 * @param {number[]} numbers - Array of numbers
 * @returns {number} The maximum value
 */
function findMaximum(numbers) {
    if (numbers.length === 0) return undefined;
    return Math.max(...numbers);
}

/**
 * Finds the minimum value in an array of numbers
 * @param {number[]} numbers - Array of numbers
 * @returns {number} The minimum value
 */
function findMinimum(numbers) {
    if (numbers.length === 0) return undefined;
    return Math.min(...numbers);
}

/**
 * Calculates the sum of all elements in an array
 * @param {number[]} numbers - Array of numbers
 * @returns {number} The sum of all elements
 */
function sumArray(numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
}

/**
 * Filters elements from an array based on a given condition
 * @param {any[]} array - The array to filter
 * @param {function} condition - The condition function
 * @returns {any[]} The filtered array
 */
function filterArray(array, condition) {
    return array.filter(condition);
}

// =======================================
// MATHEMATICAL FUNCTIONS
// =======================================

/**
 * Calculates the factorial of a given number
 * @param {number} n - The number to calculate factorial for
 * @returns {number} The factorial of n
 */
function factorial(n) {
    if (n < 0) return undefined; // Factorial not defined for negative numbers
    if (n === 0 || n === 1) return 1;
    
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

/**
 * Checks if a number is prime
 * @param {number} num - The number to check
 * @returns {boolean} True if the number is prime, false otherwise
 */
function isPrime(num) {
    if (num < 2) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

/**
 * Generates the Fibonacci sequence up to a given number of terms
 * The Fibonacci sequence is a series where each number is the sum of the two preceding ones
 * Starting from 0 and 1: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...
 * @param {number} terms - Number of terms to generate
 * @returns {number[]} Array containing the Fibonacci sequence
 */
function fibonacciSequence(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];
    if (terms === 2) return [0, 1];
    
    const sequence = [0, 1];
    for (let i = 2; i < terms; i++) {
        sequence[i] = sequence[i - 1] + sequence[i - 2];
    }
    return sequence;
}

// =======================================
// EXAMPLE USAGE AND TESTING
// =======================================

console.log("=== STRING MANIPULATION EXAMPLES ===");
console.log("Reverse 'hello':", reverseString("hello"));
console.log("Count characters in 'JavaScript':", countCharacters("JavaScript"));
console.log("Capitalize 'hello world javascript':", capitalizeWords("hello world javascript"));

console.log("\n=== ARRAY FUNCTION EXAMPLES ===");
const numbers = [3, 7, 1, 9, 4, 6];
console.log("Array:", numbers);
console.log("Maximum:", findMaximum(numbers));
console.log("Minimum:", findMinimum(numbers));
console.log("Sum:", sumArray(numbers));
console.log("Even numbers:", filterArray(numbers, num => num % 2 === 0));
console.log("Numbers > 5:", filterArray(numbers, num => num > 5));

console.log("\n=== MATHEMATICAL FUNCTION EXAMPLES ===");
console.log("Factorial of 5:", factorial(5));
console.log("Is 17 prime?", isPrime(17));
console.log("Is 15 prime?", isPrime(15));
console.log("First 10 Fibonacci numbers:", fibonacciSequence(10));

// =======================================
// ADDITIONAL HELPER FUNCTIONS (BONUS)
// =======================================

/**
 * Alternative recursive factorial implementation
 * @param {number} n - The number to calculate factorial for
 * @returns {number} The factorial of n
 */
function factorialRecursive(n) {
    if (n < 0) return undefined;
    if (n === 0 || n === 1) return 1;
    return n * factorialRecursive(n - 1);
}

/**
 * Alternative Fibonacci function that returns the nth Fibonacci number
 * @param {number} n - The position in the sequence (0-indexed)
 * @returns {number} The nth Fibonacci number
 */
function nthFibonacci(n) {
    if (n < 0) return undefined;
    if (n === 0) return 0;
    if (n === 1) return 1;
    return nthFibonacci(n - 1) + nthFibonacci(n - 2);
}

console.log("\n=== BONUS EXAMPLES ===");
console.log("Recursive factorial of 6:", factorialRecursive(6));
console.log("8th Fibonacci number:", nthFibonacci(8));