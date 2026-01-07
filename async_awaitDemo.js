// Async/Await Logic

const movieRating = () => {
  return new Promise((resolve, reject) => {
    let rating = 4.5;
    if (rating > 4) {
      resolve("Good Movie");
    } else {
      reject("Average Movie");
    }
  });
};
// movieRating()
//   .then((value) => {
//     console.log(value);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// By using the await and async method

const movieResult = async () => {
  try {
    const data = await movieRating();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
movieResult();
