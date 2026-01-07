console.log("First");
setTimeout(() => {
  console.log("second");
}, 2000);
setTimeout(() => {
  console.log("Third"); //Asynchronous function they can be handled with LIBUV thread pool it is a part of node.js
}, 0);
console.log("four");
