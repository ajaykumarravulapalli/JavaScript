let pNames = ["Realme", "Samsung", "Apple", "Honour"]; // Literal Syntax

// Ways to create an array
//let prices = [100, 200, 1300, 400];
let prices = new Array(100, 200, 1300, 400); // Object Syntax
//console.log(prices);

// To get array values
//console.log(pNames[1]);

for (let names of pNames) {
  //console.log("\t" + names);
}

//console.log("For Each Method"); // ForEach is also known as CallBack Function...
pNames.forEach((i) => {
  // console.log(i);
});

/*

// TO add Elements by using push , unshift and splice
pNames.push("OnePlus"); // add the end
pNames.unshift("POCO"); // beginning of an Array
console.log(pNames);
//pNames.splice(2, 0, "Moto", "Jio"); // they can be added at index 2
//pNames.splice(1, 2, "Moto", "Jio"); // In this they can remove the index 1 and 2 and added replace the items
pNames.pop(); // remove at end
pNames.shift(); // remove at beginning
delete pNames[2];
console.log(pNames);

*/
console.log(pNames);
console.log(pNames.slice(2, 4));
console.log(pNames.slice(-4, -2));
console.log(pNames.indexOf("Realme"));
console.log(pNames.sort());
console.log(pNames.reverse());

//Reduce
const arrayNumber = [1, 2, 3, 4, 5];
//let sum = 0;
const total = arrayNumber.reduce((sum, p) => {
  return sum + p;
}, 10); // Initail value of sum taken as 10
console.log(total);

// Example for callBack function
setTimeout(() => {
  console.log("Hello");
}, 5000); // takes 5 sec times to execute

let updateArray = arrayNumber.map((p) => {
  return p * 10;
});
console.log(updateArray);

const array1 = [1, 2, 3, 4, 5];
const array2 = [2435, 456, 4565];
const concatArray = array1.concat(array2);
console.log(concatArray);

// Spread Operator -- it can be used when we applied on two or more arrays....
let brands = [...array1, ...array2];
console.log(brands);
