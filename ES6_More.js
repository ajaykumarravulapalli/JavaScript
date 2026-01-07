// String Representation
// For representing the multiple lines we uses the BackTick Symbol

let desc = `Vignan refers to a group of educational institutions in Andhra Pradesh and Telangana, India,
 founded by Dr. L. Rathaiah, starting with Vignan Tutorials in 1982, 
 focusing on quality, research, and industry-relevant skills with many NAAC/NBA accreditations and good placements. `;
console.log(desc);

// String interpolation
let first = "Arjun";
let last = "Kumar";
console.log(`${first} ${last}`);

// Array destructing
let array1 = [10, 20, 30];
let [num1, num2, num3] = array1;
console.log(num1);
console.log(num2);
console.log(num3);

// Object Destructing
const details = {
  name: "Arjun",
  gender: "male",
  address: "Guntur",
};
console.log(details);
const { name, gender, address } = details;
console.log(name);
console.log(gender);
console.log(address);
