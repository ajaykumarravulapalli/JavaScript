var a = 100;
console.log(typeof a);
var b = 110.4434;
console.log(typeof b);
var c = "Hello";
console.log(typeof c);
var contract = true;
console.log(typeof contract);
var d;
console.log(typeof d);
var esi = null;
console.log(typeof esi);

var des = ["Developer", "HR", "Manager"];
console.log(typeof des);
console.log(Array.isArray([1, 2])); // true

let details = {
  name: "Arjun",
  id: 123,
  address: "Guntur",
};
console.log(typeof details);
console.log(details);

// Advanced dataType --> (ES6)
var tscTurnOver = BigInt(343746346896963636);
console.log(typeof tscTurnOver);

var pName = Symbol("samsung");
var pName1 = Symbol("samsung");

console.log(typeof pName);
console.log(typeof pName1);
console.log(pName == pName1);
console.log(123 === "123");
