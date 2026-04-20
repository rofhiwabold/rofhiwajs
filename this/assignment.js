let score = 85;
let grade;

switch (true) {
    case score >= 90:
        grade = "A";
        break;
    case score >= 80:
        grade = "B";
        break;
    case score >= 70:
        grade = "C";
        break;
    case score >= 60:
        grade = "D";
        break;
    default:
        grade = "F";
}

console.log("Grade:", grade);

let result = score >= 60 ? "Passed" : "Failed";

console.log("Result:", result);


// Question 2

// Part A: Convert string to number
let input = "25";
let number = Number(input);

console.log("Converted Number:", number);

// Part B: Truthy and Falsy values
let values = [0, "", "hello", null, undefined, NaN];

for (let value of values) {

    if (value) {
        console.log(value + " is Truthy");
    } else {
        console.log(value + " is Falsy");
    }

}


// Question 3


function greetingBot(name, isMorning) {

    let message = isMorning
        ? `Good morning, ${name}!`
        : `Hello, ${name}!`;

    return message;
}

// Testing the function
console.log(greetingBot("Sam", true));
console.log(greetingBot("Lisa", false));
console.log(greetingBot("John", true));


// Question 4


let post = {
    username: "sam123",
    caption: "Enjoying the beach today!",
    likes: 10,
    comments: ["Nice pic!", "Looks fun!", "Amazing!"],

    addLike: function () {
        this.likes++;
    }
};

// Increase likes by 1
post.addLike();

// Print updated likes
console.log("Likes:", post.likes);

// Object destructuring
let { username, caption } = post;

// Print username and caption
console.log("Username:", username);
console.log("Caption:", caption);


// Question 5


// Part 1: Merge two arrays using spread operator
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];

let combinedArray = [...array1, ...array2];

console.log("Combined Array:", combinedArray);


// Part 2: Print pattern using for loop

for (let i = 1; i <= 5; i++) {
    let spaces = " ".repeat(5 - i);
    let stars = "* ".repeat(i);

    console.log(spaces + stars);
}


// Part 3: Printing numbers 10 down to 1 using while loop

let num = 10;

while (num >= 1) {
    console.log(num);
    num--;
}