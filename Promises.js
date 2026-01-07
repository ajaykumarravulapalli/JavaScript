// promise = javaScript object that handles async operations
// 3 states: pending, resolved, rejected

// Syntax:
// new promise((resolve,reject) => {
//     async task
//     resolve(result) -> if successful
//     reject(error) -> if failed
// });

// Methods:
// .then()  - success
// .catch()  - failure
// .finally() - they can't depends on success or failure

// prepareFood() -> eatFood() -> goToSchool()

/**
 * Synchronous Function
 * let a = 10,
  b = 20;
result = a + b;
console.log(result); */

/**
 * ASynchronous Function
 * setTimeout(() => {
  console.log("Hello");
}, 3000);
console.log("Event2");

 */
/*
function prepareFood() {
  setTimeout(() => {
    console.log("Food is prepared");
  }, 3000);
}

function eatFood() {
  setTimeout(() => {
    console.log("Food is Eaten");
  }, 2000);
}

function goToSchool() {
  setTimeout(() => {
    console.log("went to school");
  }, 1500);
}

prepareFood();
eatFood();
goToSchool();

output
==================
// went to school
// Food is Eaten
// Food is prepared

*/

// To Resolved this problem by using the " Nested Callback " Method.

/**
 * 
 * function prepareFood(next) {
  // to pass a parameter
  setTimeout(() => {
    console.log("Food is prepared");
    next();
  }, 3000);
}

function eatFood(next) {
  setTimeout(() => {
    console.log("Food is Eaten");
    next();
  }, 2000);
}

function goToSchool() {
  setTimeout(() => {
    console.log("went to school");
  }, 1500);
}

prepareFood(() => {
  //Nested Callback Method
  eatFood(() => {
    goToSchool();
  });
});

 */
// By Using The Promises Object..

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
  let isEaten = false; //let isEaten = false; In this process any function is fail then its stop the process of synchronous ...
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

prepareFood()
  .then((value) => {
    console.log(value);
    return eatFood();
  })
  .then((value) => {
    console.log(value);
    return goToSchool();
  })
  .then((value) => {
    console.log(value);
  })
  .catch((error) => {
    console.log(error); // Once catch method executes then stops the process...
  })
  .finally(() => {
    console.log("All promises are resolved or rejected");
  });
