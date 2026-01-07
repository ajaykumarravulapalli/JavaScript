// Call Methods in JS

const productInfo = {
  //   pId: 101,
  //   pName: "realMe",
  pDetails: function (rating, price) {
    return this.pId + " " + this.pName + " " + rating + " " + price;
  },
};

// console.log(productInfo.pDetails(4.5, 20000));

const newProduct = {
  pId: 101,
  pName: "realMe",
};
console.log(`${productInfo.pDetails.call(newProduct, 4.5, 20000)}`);
