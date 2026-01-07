// Async/Await - Async = makes a function return a Promise
//             - Await = makes an async function await for a Promise

// Allows you write asynchronous code in a synchronous manner
// async doesn't have reslove or reject parameters
// verythng after Await is placed in an event queue

function prepareFood() {
  return new Promise((resolve, reject) => {
    let isFoodPrepared = true;
    setTimeout(() => {
      if (isFoodPrepared) {
        resolve("Food is prepared");
      } else {
        reject("Food is not Prepared");
      }
    }, 3000);
  });
}

function eatFood() {
  let isEaten = true; //let isEaten = false; In this process any function is fail then its stop the process of synchronous ...
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isEaten) {
        resolve("Food is Eaten");
      } else {
        reject("Food don't eaten");
      }
    }, 2000);
  });
}

function goToSchool() {
  let goSchool = true;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (goSchool) {
        resolve("went to school");
      } else {
        reject("Won't went to School");
      }
    }, 1500);
  });
}

async function asyncAwait() {
  // this can be used by usnig keywords async and await to overcome the drawback of the promises (callback hell by using  ------>   the .then() method)
  try {
    const food = await prepareFood();
    console.log(food);

    const eat = await eatFood();
    console.log(eat);

    const school = await goToSchool();
    console.log(school);
  } catch (error) {
    // console.log(error);
    console.error(error);
  }
}
asyncAwait();
