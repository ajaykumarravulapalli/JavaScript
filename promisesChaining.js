// Promises Chaining
const ticketBooking = () => {
  return new Promise((resolve, reject) => {
    let isTicketBook = true;
    if (isTicketBook) {
      resolve("Ticket is Booked");
    } else {
      reject("Ticket is Not Booked");
    }
  });
};

const popCorn = () => {
  return new Promise((resolve, reject) => {
    let isPopCorn = true;
    if (isPopCorn) {
      resolve("Buy the PopCorn");
    } else {
      reject("Not buy the PopCorn");
    }
  });
};

const cook = () => {
  return new Promise((resolve, reject) => {
    let isCook = true;
    if (isCook) {
      resolve("Buy the Cook");
    } else {
      reject("can't Buy the Cook");
    }
  });
};

ticketBooking()
  .then((value) => {
    console.log(value);
    return popCorn();
  })
  .then((value) => {
    console.log(value);
    return cook();
  })
  .then((value) => {
    console.log(value);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("The reaches to end with reslove or reject");
  });
