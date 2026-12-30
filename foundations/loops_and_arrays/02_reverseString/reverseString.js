const reverseString = function(str) {
    let result = ""
    for (const letter of str) {
        result = letter + result;
    }
    return result;
};

// Do not edit below this line
module.exports = reverseString;
