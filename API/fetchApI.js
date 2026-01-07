// Fetch API -> a modern way in JavaScript to get or post data between browser and server.

// Frontend <--  fetch API  --> server / Backend / Database

// GET POST
// returns promise
// use .then() .catch or async/await
// convert response (e.g., .json())

/**
  fetch("https://fakestoreapi.com/products")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

 */
// This a Best Way To Written...easily handled error and clean way
async function fetchAPI() {
  try {
    let response = await fetch("https://fakestoreapi.com/products");
    let data = await response.json();
    console.log(data);
  } catch (err) {
    console.log(err);
  }
}

fetchAPI();
