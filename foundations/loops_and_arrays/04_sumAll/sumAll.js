const sumAll = function(a, b) {
    let result = 0
    if ((Number.isInteger(a) && a >= 0) && (Number.isInteger(b) && b >= 0)) {
        const smaller = Math.min(a, b);
        const larger = Math.max(a, b);
        for (let i = smaller; i <= larger; i++) {
            result += i
        }
    } 
    else {
        return "ERROR"
    }
    return result;
};

// Do not edit below this line
module.exports = sumAll;
