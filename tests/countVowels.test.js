const { countVowels } = require('../countVowels.js');

describe("countVowels", function() {

   test("POSITIVE: Should count the number of vowels in a specified string", function() {
       expect(countVowels("Hello")).toBe(2);
    });

    test("POSITIVE: Should count the number of vowels in a specified string", function() {
       expect(countVowels("123123123123")).toBe(0);
    });

    test("NEGATIVE: Should perform function even if there are no vowels", function() {
       expect(countVowels("Hymn")).toBe(0);
    });

    test("EDGE: Should perform function even if string is empty", function() {
       expect(countVowels("")).toBe(0);
    });

    test("EDGE: Should return error message if input is not a string", function() {
       expect(countVowels()).toBe("Invalid input!");
    });

});