const rand = Math.random();
let value = Math.ceil(rand * 10);
console.log(value);
const gamingScore = new Promise((resolve, reject) => {
  if (value > 5) {
    resolve("High Score");
  } else {
    reject("Low Score");
  }
});

// Calling the promises by .then()
gamingScore
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
