// with Closure (correct)

const counterResult = (() => {
  let counter = 0;
  return function () {
    counter += 1;
    return counter;
  };
})(); // self Invoking function

console.log(counterResult()); // 1
console.log(counterResult()); // 2
console.log(counterResult()); // 3
