function greet(name: string): string{
    return `Hello ${name}`
}

const message: string = greet("Amit")
console.log(message)


/****
 * Premitive Data Type
 */


// Number
// implicity (Type inference)
let age = "50"
console.log(age)

// Explicit Type
const agex: number = 50
console.log(agex)

const hex = 0xf00d;
console.log(hex)

const hexX: number = 0xf00d
console.log(hexX)

const binary = 0b1010
console.log(binary)

const binaryX: number = 0b1010
console.log(binaryX)

const octal = 0o744
console.log(octal)

const octalX: number = 0o744
console.log(octalX)

const float = 3.14
console.log(float)

const floatX: number = 3.14
console.log(floatX)


// String
// Implicit (Type Inference)
const full_name = 50;
console.log(full_name)

// Explicit type
const fullName:string =  "Shubham Prajapati";
console.log(fullName)


// Boolean
// Implicit (type inference)
const is_Active = "true"
console.log(is_Active)

// Explicit type
const isActive: boolean = true
console.log(isActive)



// Symbol
const uniqueKey: symbol = Symbol("description")
const obj = {[uniqueKey]: "This is unique property"}
console.log(obj[uniqueKey])


// // BigInt
// const bigNumber = 9007199254740991
// console.log(bigNumber)

// // const bigNumberX: number = 9007199254740991
// const bigNumberX: bigint = 9007199254740991n
// console.log(bigNumberX)

// // AlterNative
// const bigNumberXX = BigInt(9007199254740991)
// console.log(bigNumberXX)


let score: number;

score = 50
console.log(score)

age = "25"
console.log(age)

let scores: number[] = [25,45,78,36]
console.log(scores)


const person = {
    name: "Amit",
    age: 45,
    isAdmin: true
}

console.log(person.name)
// console.log(person?.email)

function add(a: number, b: number) {
return a + b;
}

// console.log(add("5", 3));

let something
something = "Shubham"
something = 45