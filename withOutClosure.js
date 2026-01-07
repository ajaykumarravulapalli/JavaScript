// WithOut Closure

let counter = 1; // Global Variable
const counterResult = () => {
  let counter = 0; // Local variable is the first priority than global
  counter += 1;
  return counter;
};
console.log(counterResult());
