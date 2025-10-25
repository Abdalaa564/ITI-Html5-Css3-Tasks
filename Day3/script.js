



// // var a = [[1, 2, 1, 24], [8, 11, 9, 4], [7, 0, 7, 27], [7, 4, 28, 14], [3, 10, 26, 7]];
// // for(let i = 0; i < a.length; i++){
// //     console.log("raw" + i);
// //     for(let j = 0; j < a[i].length; j++){
// //         console.log(a[i][j]);
// //     }
// // }


// // for (let index = 0; index < 10; index++) {
// // console.log(index);
// // }


// var arrayWithDuplicate = ["Apple", "banana", "apple", 2,4,2,8,4,8,7,3,6];

// var a  = arrayWithDuplicate.map(x => typeof x === "string" ? x.toLowerCase() : x);

// console.log(Array.from(new Set(a)));

// let baseNumber = 5;
// let exponent = 3;
// let t = 1;
// for (let i = 0; i < exponent; i++) {
//     t *= baseNumber;
    
// }
//     console.log(t);

//     function factorial (n){
//         if (n < 0) return "Invalid input";
//         let result  = 1;
//         for (let i = 1; i <= n; i++) {
//             result *= i ;            
//         }
//         return result ;
//     }
// console.log(factorial(4));
// console.log(factorial(5));
// console.log(factorial(7));

// // var p = alert("welcome to my first site")


// function Eg(n) {
//     return n / 30.93;
// }

// console.log(Eg(2000).toFixed(1))

// function printNumbers() {
//     for (let i = 0; i < 20; i++) {
//         if(i % 2 === 1){console.log(i); console.log("I’m even")}
//     }
// }


// let namet = window.prompt("Enter Your name:");
// let birthYear = prompt("Enter your birth year:");
// let mobile = prompt("Enter your mobile number:");
// let color = prompt("Choose a color (red, green, or blue):");

// let nameee = Number(namet);
// let mobileee = Number(mobile) && mobile.length === 11;
// let birthYearrrr = Number(birthYear);
// let isBirthYearValid = birthYearrrr > 1900;
// let date =  new Date().getFullYear() - isBirthYearValid;
// let c = color.toLowerCase();
// let colorrr = c === "red" |c === "green" | c === "blue"

// let o = document.querySelector(".output");

// if (nameee  && mobileee && date && colorrr  ) {
//     o.style.color = color
//     o.innerHTML = `welcome ${nameee}<br>Your age is 
//     ${date} years old.<br>Mobile: ${mobileee}`;
// }

// console.log( "welll" + nameee);
// console.log("your fo" + mobileee);
// console.log("your age " + date);
// console.log(colorrr);


