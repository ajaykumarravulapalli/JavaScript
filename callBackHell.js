const studentDetails = () => {
  console.log("Info");
  setTimeout(() => {
    let rollNo = [1, 2, 3, 4, 5];
    console.log(rollNo);
    setTimeout(() => {
      const data = {
        names: "Arjun",
        qualification: "BTech",
      };
      console.log(`${data.names} : ${data.qualification} `);
      console.log(rollNo[0]);
    }, 2000);
  }, 2000);
};
studentDetails();
