var _a;
function greet(name) {
    return "Hello ".concat(name);
}
var message = greet("Amit");
console.log(message);
/****
 * Premitive Data Type
 */
// Number
// implicity (Type inference)
var age = "50";
console.log(age);
// Explicit Type
var agex = 50;
console.log(agex);
var hex = 0xf00d;
console.log(hex);
var hexX = 0xf00d;
console.log(hexX);
var binary = 10;
console.log(binary);
var binaryX = 10;
console.log(binaryX);
var octal = 484;
console.log(octal);
var octalX = 484;
console.log(octalX);
var float = 3.14;
console.log(float);
var floatX = 3.14;
console.log(floatX);
// String
// Implicit (Type Inference)
var full_name = 50;
console.log(full_name);
// Explicit type
var fullName = "Shubham Prajapati";
console.log(fullName);
// Boolean
// Implicit (type inference)
var is_Active = "true";
console.log(is_Active);
// Explicit type
var isActive = true;
console.log(isActive);
// Symbol
var uniqueKey = Symbol("description");
var obj = (_a = {}, _a[uniqueKey] = "This is unique property", _a);
console.log(obj[uniqueKey]);
// // BigInt
// const bigNumber = 9007199254740991
// console.log(bigNumber)
// // const bigNumberX: number = 9007199254740991
// const bigNumberX: bigint = 9007199254740991n
// console.log(bigNumberX)
// // AlterNative
// const bigNumberXX = BigInt(9007199254740991)
// console.log(bigNumberXX)
var score;
score = 50;
console.log(score);
age = "25";
console.log(age);
var scores = [25, 45, 78, 36];
console.log(scores);
var person = {
    name: "Amit",
    age: 45,
    isAdmin: true
};
console.log(person.name);
// console.log(person?.email)
function add(a, b) {
    return a + b;
}
// console.log(add("5", 3));
var something;
something = "Shubham";
something = 45;
