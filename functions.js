function withOutPara() {
  console.log("Hello");
}

function withPara(a, b) {
  console.log("Sum is : " + (a + b));
}

withOutPara();
withPara(5, 5);

// Return a value from a function
function withReturn(a, b) {
  return a * b;
}

let sum = withReturn(5, 5);
console.log(sum);

// ES6 new Function -> "Arrow Function"
const arrowDemo = () => {
  console.log("Executed by using arrow functions");
};
arrowDemo();

const arrowDemoPara = (a) => {
  return a;
};
let division = arrowDemoPara(
  "Executed by using arrow using return type functions"
);
console.log(division);

//In a simple way of Arrow Function
const addNums1 = (a, b) => a + b;
let sumAdd = addNums1(10, 20);
console.log(sumAdd);

const addNumsReturn = (a, b) => {
  return a * b;
};
let arrowRet = addNumsReturn(10, 20);
console.log(arrowRet);

const printNum = (a, ...b) => {
  console.log(`The first parameter is ${a}`);
  console.log(`The second parameter is ${b}`);
};
printNum(10, 100, 32, 3, 4, 3);

[a, b, ...rest] = [10, 20, 30, 40, 50];

console.log(rest);

const sumNum = (a, b = 20) => {
  console.log(`${a + b}`);
};
sumNum(10, 50);
sumNum(10); //  In this condition we use the default parameter...
