// This Keyword
const employInfo = {
  eFirstName: "Arjun",
  eLastName: "Kumar",
  fullName: function () {
    return this.eFirstName + " " + this.eLastName;
    // console.log(`${eFirstName}+${eLastName}`);
  },
};
console.log(employInfo.fullName());
