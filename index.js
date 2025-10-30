//1
let myName = "Bassam";
let myAge = "36";
let myFavoriteFood = "Ramen";
let mySiblings = 5;
let iHavePet = false;

let answer;
if (iHavePet == false) {
  answer = "no";
}

console.log(
  "Hello, my name is " +
    myName +
    " and I am " +
    myAge +
    " years old. I have " +
    mySiblings +
    " siblings and we have " +
    answer +
    " pets. Finally and most importantly, my favorite food is " +
    myFavoriteFood
);

//2
let myFavFruits = ["oranges", "pears", "grapes", "apples", "plums"];

console.log(myFavFruits[0]);
console.log(myFavFruits[3]);
myFavFruits.push("Banana");
console.log(myFavFruits);

//3
let myFavMovies = [
  "The Matrix",
  "The Ghost in the Shell",
  "Terminator 2",
  "BladeRunner 2049",
  "Heat",
  "Lord of the Rings",
];

// console.log(myFavMovies[5]);
console.log(myFavMovies[myFavMovies.length - 1]);
// console.log(myFavMovies[4]);
console.log(myFavMovies[myFavMovies.length - 2]);
// delete myFavMovies[5];
let lastMovie = myFavMovies.pop();
console.log(myFavMovies);
console.log(lastMovie);

//4
let myPet = {
  type: "Cat",
  breed: "Scottish Fold",
  age: 3,
  name: "layla",
  isVegetarian: false,
  sound: function () {
    return this.name + " meows obviously!";
  },
  itsFriend: {
    type: "Cat",
    breed: "Ragdoll",
    age: 2,
    name: "Noor",
    isVegetarian: false,
  },
};

//dot notation
console.log(myPet.age);
//or using array
console.log(myPet["age"]);
console.log(myPet.itsFriend.name);
//or if itsfriend is "itsfriend" instead then you would write console.log(myPet.["itsfriend"].name);
console.log(myPet.sound());

//5
let myFavSport = "Football";

//template string templates
let text5 = `My name is ${myName} and I'm ${myAge} years old and I enjoy watching ${myFavSport}. `;
console.log(text5);

//6

let weather = "Rainy";
let recommendation;

//dont set weather=sunny in an if statement, that defines the variables, instead use == or ===
if (weather === "Sunny") {
  recommendation = "Wear Sunglasses";
} else if (weather === "Rainy") {
  recommendation = "Don't forget your umbrella!";
} else if (weather === "Snowing") {
  recommendation = "Wear a winter jacket.";
} else {
  recommendation = "No idea what you should wear :(";
}

console.log(recommendation);
