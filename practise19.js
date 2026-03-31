//19. Mini Bio Generator

let name = "Yasir";
let age = 25;
let city = "Nairobi";
let favoriteFood = "Pizza";
let hobby = "Reading";

let favoriteThings = ["Traveling" , "Conding", "Music"];
let person = {
    name: name,
    age: age,
    city: city,
    favoriteFood: favoriteFood
};

//print a mini bio using the string variables
console.log("Name: " + name);
console.log("Age: " + age);
console.log("City: " + city);
console.log("Favorite Food: " + favoriteFood);
console.log("Hobby: " + hobby);

//print the array
console.log("Favorite Things: " + favoriteThings.join(", "));

//print the object
console.log("Person Details:");
for (let key in person) {
    console.log(key + ": " + person[key]);
}

//print the length of your name
console.log("Length of Name: " + name.length);

//print the first letter of your city
console.log("First Letter of City: " + city.charAt(0));