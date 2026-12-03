//Q No. 01 

// let user = prompt("Enter a Character")

// let num1 = [65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90];
// let num2 = [97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122];
// let letter1 = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
// let letter2 = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
// for (let i = 0; i <= 25; i++){
//     if (user == letter1[i]) {
//     document.write("LETTER : " + letter1[i] + "<br>" + "ASCII CODE : " + num1[i] + "<br>" + "CASE : " + "Uppercase Letter")
// }else if (user == letter2[i]){
//     document.write("LETTER : " + letter2[i] + "<br>" + "ASCII CODE : " + num2[i] + "<br>" + "CASE : " + "Lowercase Letter")
// }
// }

// Q No. 02

// let num1 = +prompt("Enter First Integer");
// let num2 = +prompt("Enter Second Integer");
// if (num1 > num2) {
//     document.write(num1 + " is larger")
// }else if (num2 > num1) {
//     document.write(num2 + " is larger")
// }else {
//     document.write("Both integers are equal")
// }

// Q No. 03

// let num = +prompt("Enter a Number");
// if (num > 0) {
//     document.write("The number is Positive");
// }else if (num < 0) {
//     document.write("The number is Negative");
// }else {
//     document.write("The number is Zero");
// }

// Q No. 04

// let letter = prompt("Enter a Letter");
// let vowel = ["a","e","i","o","u","A","E","I","O","U"];
// if (letter == vowel[0] || letter == vowel[1] || letter == vowel[2] || letter == vowel[3] || letter == vowel[4] || letter == vowel[5] || letter == vowel[6] || letter == vowel[7] || letter == vowel[8] || letter == vowel[9]) {
//     document.write ("This is True")
// }else {
//     document.write("This is False")
// }

// Q No. 05

// let password = prompt("Enter Your Password");
// let ans = "Ahmed125";
// if (password == ans) {
//     document.write ("Correct! The Password you entered matches the orignal password")
// }else {
//     alert("Incorrect Password")
// }

// Q No. 06

// let hour = prompt("Enter a Hour");
// if (hour < 18) {
//     document.write("Good Day")
// }else{
//     document.write("Good Evening")
// }

// Q No. 07

// let time = +prompt("Enter a Time");

// if (time >= 0 && time < 12) {
//     document.write("Good Morning!")
// }else if(time >= 12 && time < 17) {
//     document.write("Good Afternoon!")
// }else if(time >= 17 && time < 21) {
//     document.write("Good Evening!")
// }else if(time >= 21 && time < 24) {
//     document.write("Good Night!")
// }