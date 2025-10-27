// 1- Write a program that allow to user enter number then print it
// Example
// Input: 5
// Output: 5
// var num_1 = +window.prompt("enter a number");
// console.log(num_1);

// 2- Write a program that take number from user then print yes if that number can divide by 3
// and 4 otherwise print no
// Example1
// Input: 12 Output Yes
// Example 2
// Input: 9 Output No
// var num_2 = +window.prompt("enter a number that can be divided by 3 and 4");
// switch (true) {
// 	case num_2 % 3 == 0:
// 	case num_2 % 4 == 0:
// 		console.log("Yes");
// 		break;
// 	default:
// 		console.log("No");
// 		break;
// }

// 3- Write a program that allows the user to insert 2 integers then print the max
// Example1
// Input: 3 5
// Output: 5
// Example 2
// Input: 10 7
// Output: 10
// var max_min_1 = +window.prompt("enter the first number ");
// var max_min_2 = +window.prompt("enter the second number ");
// if (max_min_1 > max_min_2) {
// 	console.log(max_min_1);
// } else if (max_min_1 < max_min_2) {
// 	console.log(max_min_2);
// } else {
// 	console.log("equal");
// }

// 4- Write a program that allows the user to insert an integer then print negative if it is
// negative number otherwise print positive.
// Example 1
// Input: -5
// Output negative
// Example2
// Input: 10
// Output positive

//var integer_1 = +window.prompt("enter a positive or negative number ");

// if (integer_1 > 0) {
// 	console.log("Positive");
// } else if (integer_1 < 0) {
// 	console.log("nigative");
// } else {
// 	console.log("Zero");
// }

// 5- Write a program that take 3 integers from user then print the max element
// and the min element.
// Example 1
//    Input:7,8,5
// Output:
// max element = 8
// Example2
// Input: 3 6 9
// Outputs:
// Max element = 9
// Min element = 3
// min element = 5
// var max_min_1 = +window.prompt("enter the first number ");
// var max_min_2 = +window.prompt("enter the second number ");
// var max_min_3 = +window.prompt("enter the third number ");
// var max;
// if (max_min_1 >= max_min_2 && max_min_1 >= max_min_3) {
// 	max = max_min_1;
// } else if (max_min_1 <= max_min_2 && max_min_3 <= max_min_2) {
// 	max = max_min_2;
// } else if (max_min_3 >= max_min_2 && max_min_3 >= max_min_1) {
// 	max = max_min_3;
// } else {
// 	console.log("Somthing Wrong");
// }
// console.log(max);

// 6- Write a program that allows the user to insert integer number then
//  check If a number is oven or odd
// 7- Example 1
// Input: 8
// Output: even
//  Example 2
// Input: 7
//  Output: odd
// var num = +window.prompt("enter a number");
// if (num % 2 === 0) {
// 	console.log("even");
// } else {
// 	console.log("odd");
// }

// 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u)
// then print vowel otherwise print consonant
// Example1
// Input: O
//  Output: vowel
// Example 2
// Input: b
// Output:
//  Consonant

// var letter = window.prompt("enter a letter please ").toLowerCase();
// switch (letter) {
// 	case "a":
// 	case "e":
// 	case "i":
// 	case "o":
// 	case "u":
// 		console.log("Vowel");
// 		break;
// 	default:
// 		console.log("Consonant");
// 		break;
// }

// 9- Write a program that allows user to insert integer then print all numbers between 1 to
// that’s number
// Example Input 5
// Output 1, 2, 3, 4, 5
// var count = +window.prompt("enter the number");
// for (var i = 1; i <= count; i++) {
// 	console.log(i);
// }

// 10- Write a program that allows user to insert integer then print a multiplication table up to 12.
// Example
// Input: 5
// Outputs:
// 5 10 15 20 25 30 35 40 45 50 55 60
// var count = +window.prompt("enter the number");
// for (var i = 1; i <= 12; i++) {
// 	console.log(i * count);
// }
// 11- Write a program that allows to user to insert number then print all even numbers
// between 1 to this number
// Example:
// Input: 15
// Output: 2 4 6 8 10 12 14
// var count = +window.prompt("enter the number");
// for (var i = 2; i <= count; i += 2) {
// 	console.log(i);
// }

// 12- Write a program that take two integers then print the power
// Example:
// Input: 4 3
// Output:  64
// Hint how to calculate 4^3 = 4 * 4 * 4 =64

// var num_1 = +window.prompt("enter first number (the base)");
// var num_2 = +window.prompt("enter the second number (the power)");
// console.log(num_1 ** num_2);

// 12- Write a program to enter marks of five subjects and calculate total, average and
// percentage.
//          Example
// Input: - Enter Marks of five subjects:

// 95
// 76
// 58
// 90
// 89

// Output:-.Total marks = 435
//                  Average Marks =87
//    Percentage =87
// var num_1 = +window.prompt("enter the first grade");
// var num_2 = +window.prompt("enter the second grade");
// var num_3 = +window.prompt("enter the third grade");
// var num_4 = +window.prompt("enter the fourth grade");
// var num_5 = +window.prompt("enter the fifth grade");

// var total = num_1 + num_2 + num_3 + num_4 + num_5;
// console.log("the total marks  is= " + total);
// var average = total / 5;
// console.log("the average marks is= " + average);
// var percentage = average + "%";
// console.log("the percentage marks is = " + percentage);

// 13-Write a program to input month number and print number of days in that
// month.
// Example:
// Input: - Month Number: 1
//        Output:-.  Days in Month: 31
// var month = +window.prompt("Enter month number (1-12): ");

// switch (month) {
// 	case 1: // January
// 	case 3: // March
// 	case 5: // May
// 	case 7: // July
// 	case 8: // August
// 	case 10: // October
// 	case 12: // December
// 		console.log("Days in Month: 31");
// 		break;

// 	case 4: // April
// 	case 6: // June
// 	case 9: // September
// 	case 11: // November
// 		console.log("Days in Month: 30");
// 		break;

// 	case 2: // February
// 		console.log("Days in Month: 28 or 29");
// 		break;

// 	default:
// 		console.log(
// 			"Invalid month number! Please enter a number between 1 and 12."
// 		);
// 		break;
// }

// 14- Write a program to input marks of five subjects
// Physics, Chemistry, Biology, Mathematics and Computer
//   , Find percentage and grade

// Percentage >= 90%: Grad A
// Percentage >= 80%: Grad B
// Percentage >= 70%: Grad C
// Percentage >= 60%: Grad D
// Percentage >= 40%: Grad E
// Percentage < 40%: Grad F

// var physics = +window.prompt("Enter marks for Physics: ");
// var chemistry = +window.prompt("Enter marks for Chemistry: ");
// var biology = +window.prompt("Enter marks for Biology: ");
// var mathematics = +window.prompt("Enter marks for Mathematics: ");
// var computer = +window.prompt("Enter marks for Computer: ");

// Calculate total and percentage
// var total = physics + chemistry + biology + mathematics + computer;
// var percentage = total / 5; // Assuming each subject is out of 100

// console.log("Percentage: " + percentage + "%");

// // Determine grade
// if (percentage >= 90) {
// 	console.log("Grade: A");
// } else if (percentage >= 80) {
// 	console.log("Grade: B");
// } else if (percentage >= 70) {
// 	console.log("Grade: C");
// } else if (percentage >= 60) {
// 	console.log("Grade: D");
// } else if (percentage >= 40) {
// 	console.log("Grade: E");
// } else {
// 	console.log("Grade: F");
// }

// ******************************** Using switch case*******************************

// 15- Write a program to print total number of days in month

// var month = +window.prompt("Enter month number (1-12): ");

// switch (month) {
// 	case 1: // January
// 	case 3: // March
// 	case 5: // May
// 	case 7: // July
// 	case 8: // August
// 	case 10: // October
// 	case 12: // December
// 		console.log("Days in Month: 31");
// 		break;

// 	case 4: // April
// 	case 6: // June
// 	case 9: // September
// 	case 11: // November
// 		console.log("Days in Month: 30");
// 		break;

// 	case 2: // February
// 		console.log("Days in Month: 28 or 29");
// 		break;

// 	default:
// 		console.log(
// 			"Invalid month number! Please enter a number between 1 and 12."
// 		);
// 		break;
// }
// 16- Write a program to check whether an alphabet is vowel or consonant
// var letter = window.prompt("Enter an alphabet: ").toLowerCase();

// switch (letter) {
//   case "a":
//   case "e":
//   case "i":
//   case "o":
//   case "u":
//     console.log("Vowel");
//     break;
//   default:
//     console.log("Consonant");
//     break;
// }

// 17- Write a program to find maximum between two numbers
// var num1 = +window.prompt("Enter first number:");
// var num2 = +window.prompt("Enter second number:");

// switch (true) {
//   case (num1 > num2):
//     console.log("Maximum = " + num1);
//     break;
//   case (num2 > num1):
//     console.log("Maximum = " + num2);
//     break;
//   default:
//     console.log("Both numbers are equal");
//     break;
// }

// 18- Write a program to check whether a number is even or odd
// var num = +window.prompt("Enter a number:");

// switch (num % 2) {
// 	case 0:
// 		console.log("Even");
// 		break;
// 	case 1:
// 	case -1: // handle negative odd numbers
// 		console.log("Odd");
// 		break;
// 	default:
// 		console.log("Invalid input");
// 		break;
// }

// 19- Write a program to check whether a number is positive or negative or zero
// var num = +window.prompt("Enter a number:");

// switch (true) {
//   case (num > 0):
//     console.log("Positive");
//     break;
//   case (num < 0):
//     console.log("Negative");
//     break;
//   case (num === 0):
//     console.log("Zero");
//     break;
//   default:
//     console.log("Invalid input");
//     break;
// }

// 20- Write a program to create Simple Calculator

var num1 = +window.prompt("Enter first number:");
var operator = window.prompt("Enter operator (+, -, *, /):");
var num2 = +window.prompt("Enter second number:");

switch (operator) {
	case "+":
		console.log("Result = " + (num1 + num2));
		break;
	case "-":
		console.log("Result = " + (num1 - num2));
		break;
	case "*":
		console.log("Result = " + num1 * num2);
		break;
	case "/":
		if (num2 !== 0) console.log("Result = " + num1 / num2);
		else console.log("Error: Cannot divide by zero");
		break;
	default:
		console.log("Invalid operator");
		break;
}
