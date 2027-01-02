function add7(number) {
    return number + 7;
}

console.log(add7(10));

function multiply(x,y) {
    return x * y;
}

console.log(multiply(2, 3));

function capitalize(text) {
    let lower = text.toLowerCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1);
}

console.log(capitalize("abcd"));
console.log(capitalize("ABCD"));
console.log(capitalize("aBcD"));

function lastLetter(text) {
    return text.slice(-1)
}

console.log(lastLetter("abcd"));