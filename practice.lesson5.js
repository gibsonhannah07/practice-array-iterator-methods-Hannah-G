// Task 1: using forEach() //
let favoriteCities = ["Asheville", "Minneapolis", "Kansas City", "Deadwood", "Branson"];
favoriteCities.forEach(function(city) {
    console.log(city.toUpperCase());
});


// Task 2: transforming with map() //
let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(function(num) {
    return num * num;
});
console.log(squares);

// Task 3: filtering with filter() //
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(function(score) {
    return score >= 80;
});
console.log(highScores);

// Task 4: finding with find() and findIndex() //
let favoriteFood = ["chicken parmesan", "steak", "caesar salad", "brownies", "spaghetti squash"];
let longNamedFood = favoriteFood.find(food => food.length > 4);
let indexOfLongNamedFood = favoriteFood.findIndex(function(food) {
    return food.length > 4;
}); 
console.log("First food with more than 4 letters: ", longNamedFood);
console.log("Index of that food: ", indexOfLongNamedFood);

