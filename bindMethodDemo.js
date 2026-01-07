// Bind Method in JS

const movieInfo = {
  mDetails: function () {
    return this.heroName + " " + this.villanName;
  },
};

const puspha = {
  heroName: "Allu Arjun",
  villanName: " fahadh faasil",
};

//  console.log(movieInfo.mDetails.bind(puspha)); -- it not working in clg

const boundDetails = movieInfo.mDetails.bind(puspha);
console.log(boundDetails());
