// function countVowels(str) {

//     let counter = 0;

//     str = str.toLowerCase();

//     for (let i = 0; i < str.length; i++) {

//         if(str.charAt(i) === 'a' || str.charAt(i) === 'e' || str.charAt(i) === 'i' || str.charAt(i) === 'o' || str.charAt(i) === 'u') {
//             counter++;
//         }

//     }

//     return counter;

// }


// Refactored function
function countVowels(str) {

    if (typeof str != "string") {
        return "Invalid input!"
    }

    let counter = 0;
    let searchString = "aeiou";

    str = str.toLowerCase();

    for (let char of str) {

        if (searchString.includes(char)) {

            counter++;

        }

    }

    return counter;

}

module.exports = { countVowels };