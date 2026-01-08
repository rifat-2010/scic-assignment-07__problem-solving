// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

// Example:

// Input: "hello world"
// Output: "Hello World"


function CapitalizeFirstLetter(str){
    const words = str.split(" ");
    const CapitalizeWord = [];
    for(let i = 0; i< words.length; i++){
        const word = words[i];
        const capitalized =
            word[0].toUpperCase() + word.slice(1);
        CapitalizeWord.push(capitalized);
    }
    return CapitalizeWord.join(" ");
};


// console.log(CapitalizeFirstLetter("hello world"));