// Apply Method in JS

const studentInfo = {
  //   sName: "Arjun",
  //   sNo: 101,
  studentDetails: function (qualification, mobileNo) {
    return this.sName + " " + this.sNo + " " + qualification + " " + mobileNo;
  },
};
// console.log(studentInfo.studentDetails());

const sQualification = {
  sName: "Arjun",
  sNo: 101,
};

console.log(
  studentInfo.studentDetails.apply(sQualification, ["BTech", "9392237665"])
);
