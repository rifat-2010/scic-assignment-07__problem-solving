# Problem-Solving Assignment 07

## Overview

This project contains 10 JavaScript problem-solving exercises designed to develop core programming skills including string manipulation, array operations, and logic building. Each problem is implemented with a clear function and example test cases.

---

## Video Explanation

For detailed explanations of selected problems in Bengali, please watch the video:

🎥 **[Watch Video Explanation - Google Drive](https://drive.google.com/file/d/1S2i46_fXH2QAQ1Kbs30p-TXRBivP7073/view?usp=sharing)**

**Problems Explained in Video:** Problems 1, 2, 3, 4, and 6

---

## Problems Overview

### Problem 1: Reverse a String ✅ (Explained in Video)

**File:** [problem1.js](problem1.js)

**Description:** Reverse the characters in a string.

**Function:** `reversingString(str)`

**Example:**

- Input: `"hello"`
- Output: `"olleh"`

**Approach:** Uses JavaScript's built-in `split()`, `reverse()`, and `join()` methods to reverse the string.

---

### Problem 2: Count Vowels in a String ✅ (Explained in Video)

**File:** [problem2.js](problem2.js)

**Description:** Count the number of vowels (a, e, i, o, u) in a given string.

**Function:** `countVowels(str)`

**Example:**

- Input: `"programming"`
- Output: `3`

**Approach:** Iterates through the string and counts characters that match any vowel (case-insensitive).

---

### Problem 3: Check for Palindrome ✅ (Explained in Video)

**File:** [problem3.js](problem3.js)

**Description:** Verify if a string reads the same forward and backward.

**Function:** `checkPalindrome(str)`

**Example:**

- Input: `"madam"`
- Output: `true`
- Input: `"hello"`
- Output: `false`

**Approach:** Compares the original string with its reversed version.

---

### Problem 4: Find the Maximum Number ✅ (Explained in Video)

**File:** [problem4.js](problem4.js)

**Description:** Find and return the largest number in an array.

**Function:** `findMax(arr)`

**Example:**

- Input: `[5, 1, 9, 3]`
- Output: `9`

**Approach:** Iterates through the array while tracking the maximum value encountered.

---

### Problem 5: Remove Duplicates from an Array

**File:** [problem5.js](problem5.js)

**Description:** Remove all duplicate numbers from an array, keeping only unique values.

**Function:** `removeDuplicates(arr)`

**Example:**

- Input: `[1, 2, 2, 3, 4, 4]`
- Output: `[1, 2, 3, 4]`

**Approach:** Creates a new array and only adds elements that haven't been added before using the `includes()` method.

---

### Problem 6: Sum of All Numbers in an Array ✅ (Explained in Video)

**File:** [problem6.js](problem6.js)

**Description:** Calculate the total sum of all numbers in an array.

**Function:** `sumOfAllNumbers(arr)`

**Example:**

- Input: `[1, 2, 3, 4]`
- Output: `10`

**Approach:** Iterates through the array and accumulates the sum using a loop.

---

### Problem 7: Find Even Numbers in an Array

**File:** [problem7.js](problem7.js)

**Description:** Extract and return all even numbers from a given array.

**Function:** `findEvenNumbers(arr)`

**Example:**

- Input: `[1, 2, 3, 4, 5, 6]`
- Output: `[2, 4, 6]`

**Approach:** Filters the array by checking if each number is divisible by 2 using the modulo operator.

---

### Problem 8: Capitalize First Letter of Each Word

**File:** [problem8.js](problem8.js)

**Description:** Convert the first letter of each word to uppercase.

**Function:** `CapitalizeFirstLetter(str)`

**Example:**

- Input: `"hello world"`
- Output: `"Hello World"`

**Approach:** Splits the string into words, capitalizes the first character of each word, and joins them back together.

---

### Problem 9: Find the Factorial of a Number

**File:** [problem9.js](problem9.js)

**Description:** Calculate the factorial of a given number using a loop.

**Function:** `factorial(n)`

**Example:**

- Input: `5`
- Output: `120` (5 × 4 × 3 × 2 × 1)

**Approach:** Uses a loop to multiply all numbers from 1 to n.

---

### Problem 10: PingPong Challenge

**File:** [problem10.js](problem10.js)

**Description:** Iterate from 1 to 20 with special logic for multiples.

**Function:** `pingPong()`

**Rules:**

- For multiples of 3: print "Ping"
- For multiples of 5: print "Pong"
- For multiples of both 3 and 5: print "PingPong"
- Otherwise: print the number itself

**Example Output:**

```
1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16...
```

**Approach:** Uses conditional statements to check divisibility and prints the appropriate value.

---

## File Structure

```
scic-problem-solving-assignment-07/
├── problem1.js          # Reverse a String
├── problem2.js          # Count Vowels in a String
├── problem3.js          # Check for Palindrome
├── problem4.js          # Find the Maximum Number
├── problem5.js          # Remove Duplicates from an Array
├── problem6.js          # Sum of All Numbers in an Array
├── problem7.js          # Find Even Numbers in an Array
├── problem8.js          # Capitalize First Letter of Each Word
├── problem9.js          # Find the Factorial of a Number
├── problem10.js         # PingPong Challenge
└── readme.md            # This file
```

---

## How to Run

To test any of the problems, uncomment the console.log statements at the bottom of each file:

```bash
node problem1.js
node problem2.js
# ... and so on
```

---

## Key Concepts Covered

- **String Operations:** Reversal, counting characters, case manipulation
- **Array Operations:** Finding max, filtering, removing duplicates, summation
- **Loop Concepts:** For loops, conditional logic, iteration
- **Logic Building:** Palindrome checking, factorial calculation
- **Problem Solving:** Breaking down problems into manageable steps

---

## Summary

This assignment covers fundamental JavaScript concepts essential for problem-solving. The problems progress from simple string and array manipulations to more complex logical challenges. All solutions demonstrate the importance of understanding loops, conditionals, and built-in methods in JavaScript.

For detailed implementation explanations, refer to the **[video guide](https://drive.google.com/file/d/1S2i46_fXH2QAQ1Kbs30p-TXRBivP7073/view?usp=sharing)** which covers problems 1, 2, 3, 4, and 6.

---

**Created:** January 2026  
**Language:** JavaScript  
**Total Problems:** 10
