// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

// Example:

// Input: "madam"
// Output: true
// Input: "hello"
// Output: false



function checkPalindrome(str){
    const reversedStr = str.split("").reverse().join("");

    if(str === reversedStr){
        return true;
    }else{
        return false;
    }
}

// console.log(checkPalindrome("madam"));
// console.log(checkPalindrome("hello"));