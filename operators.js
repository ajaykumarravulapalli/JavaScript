// Arthematic Operators { + , - , * , % , /}
let a = 10;
let b = 20;
console.log("Addition: " + (a + b));
console.log("substraction: " + (a - b));
console.log("Multiplication: " + a * b);
console.log("Remainder: " + (a % b));
console.log("Division: " + a / b);

// Tricky
console.log(a + b + "HI");
console.log("HI" + (a + b));
console.log("20" - "10"); // same datatype the arithematic operation can be applied...
console.log("20" * "10");
console.log("20" / 2); //10
console.log(20 / "hi"); //Nan

//assignment operator
console.log(10 === "10");
console.log(10 == "10");
