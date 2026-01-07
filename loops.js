// for loop
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// while loop
let n = 10;
let i = 1;
while (i <= n) {
  console.log(i);
  i++;
}

// do while loop
let i1 = 1;
do {
  console.log(i1);
  i1++;
} while (i1 <= 10);

//New Loops in ES6 --- for_of and for_in

// for in
let array2 = ["Arya", "Tarun", "Abdul"];
for (let names in array2) {
  console.log(array2[names]);
}

// for of
let array3 = ["Akhil", "Tarun", "Abdul"];
for (let names of array3) {
  console.log(names);
}

// forEach
let array1 = ["Ajith", "Tarun", "Abdul"];
array1.forEach((array1) => {
  console.log(array1);
});

let student = {
  name: "Tarun",
  gender: "M",
  status: "Mingle",
  address: "xyz",
};

// they returns the keys only
for (let details in student) {
  console.log(details);
}

// they returns the values only
for (let detail of Object.values(student)) {
  console.log(detail);
}

// How to retrieve from the string
let clg = "vignan";
for (let i = 0; i < clg.length; i++) {
  console.log(clg.charAt(i));
}

// in this they return the index no.
for (let c in clg) {
  console.log(c);
}

// in this they return the characters
for (let c of clg) {
  console.log(c);
}
