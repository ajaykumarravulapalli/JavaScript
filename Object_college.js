// Object  in js
const movieInfo = {
  title: "Akandha2",
  hero: "NBK",
  director: "Boyapati",
};

// How to get
console.log(movieInfo.director);
console.log(movieInfo["hero"]);

// for in
for (let value in movieInfo) {
  console.log(movieInfo[value]);
}

// Advanced Methods ---> " Object.keys "
Object.keys(movieInfo).forEach((key) => {
  console.log(key);
});

// Advanced Methods ---> " Object.values "
Object.values(movieInfo).forEach((value) => {
  console.log(value);
});

// Advanced Methods ---> " Object.entries "
Object.entries(movieInfo).forEach((entry) => {
  console.log(entry[0] + " : " + entry[1]);
});

for (let key in movieInfo) {
  console.log(key + " : " + movieInfo[key]);
}

// Advanced Methods
for (let [info, infoVal] of Object.entries(movieInfo)) {
  console.log(info + " : " + infoVal);
}

// Nested Object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};

console.log(myObj.cars[0].models);
// let n = myObj.cars.length;
// for (let i = 0; i < n; i++) {
//   console.log(myObj.cars[i].models);
// }

const cartItems = {
  products: [
    { pid: 1323, name: "drone", price: 2000 },
    { pid: 4344, name: "AC", price: 30000 },
  ],
  shiftingAddress: {
    street: "vadlamudi",
    area: "Guntur",
    pinCode: 522213,
  },
  userInfo: {
    userId: 1323,
    userName: "Arjun",
  },
};

console.log(cartItems.userInfo);
