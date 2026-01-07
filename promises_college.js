// Promises..
const movieRating = new Promise((resolve, reject) => {
  let rating = 3.5;
  if (rating > 4) {
    resolve("Good Movie");
  } else {
    reject("Average Movie");
  }
});

// Calling the promises by .then()
movieRating
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
