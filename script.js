// QUESTION 1
// even or odd checker

// assign the number to a variable
let number = prompt('input a number');

// even numbers are perfectly divisible by 2 with zero as remainder but odd numbers aren't perfectly divisible by 2
if (number % 2 === 0){
  console.log(`${number} is even`);
}else {
  console.log(`${number} is odd`);
}1


// QUESTION 2
// age elibility checker

// store age in a variable
let age = prompt('How old are you?');

if (age >= 18){
  console.log('You are eligible to vote');
} else {
  console.log ('You are not eligible to vote');
};


// QUESTION 3
// grade evaluator

// store the students score in a variable
let score = '56';

if (score < 50){
  console.log('fail');
} else if (score >= 50 && score <= 59){
  console.log('C');
}else if (score >= 60 && score <= 69){
  console.log('B');
} else {
  console.log('A');
}


// QUESTION 4 
// login Validation 

let userName = 'admin';
let password = '1234';

// to check if both username and password are correct we use if statement
if(userName === 'admin' && password === '1234'){
  console.log('Login Successful')
} else {
  console.log ('Invalid credentials');
}


// QUESTION 5
// Product discount calculator

let product = {
  name: 'television' ,
  price: 1200,
  isMember: true
};

// create a variable for the final price
let finalPrice;  

if (product.isMember){
  // 10% discount = 90% of original price
  finalPrice = 0.9 * product.price;
} else {
  finalPrice = product.price;
}

console.log (finalPrice);