// const funExample = function () {
//     console.log("This is Functional Expression Example ");
// }
// 
// funExample()
// funExample()
// 
// // function with parameter : When ever we want to give input to the function then fo with function with parameter 
// 
// let addition = function (a = 10, b = 20) {
//     console.log(a);
//     console.log(b);
//     return a + b;
// }
// // r=addition(50,40);
// console.log(addition(50, 40));
// 
// 
// const emp1 = display("ravi", "Developer", 50000);
// //normal function
// function display(x, y, z) {
//     console.log("This is normal Function");
//     console.log(x, y, z);
//     return {
//         name: x, role: y, salary: z
//     }
// }
// 
// const emp2 = display("rani", "backend Developer", 95000);
// console.log(emp1);
// console.log(emp2);
// 
// 
// 
// 
// 
// //immediate invoking function[IIF]/ self calling function
// 
// (function (username, password) {
//     console.log(username);
//     console.log(password);
//     return username + password;
// })("reddy@#2", "user@123")
// 
// 
// // Arrow function [ES-6] 
// let arrowFunction = (n, m) => {
//     let num = 10;
//     console.log(num);
//     console.log(n, m);
//     console.log("This is arrow function");
// }
// arrowFunction(true, "laptop")
// 
// 
// 
// function outerFun() {
//     let outerVar = 10;
//     console.log(outerVar);
//     console.log("This is Outer Function");
//     function InnerFun() {
//         let innerVar = 50;
//         console.log(outerVar);
//         console.log(innerVar);
// 
//         console.log("This is Inner Function");
//     }
//     InnerFun()
// }
// 
// outerFun();
// 
// 
// 
// 
// 
// function login() {
//     console.log("User login successfully");
// }
// 
// function register() {
//     console.log("User register successfully");
// }
// function homePage(signUp, sigIn) {
//     console.log("This is Home Page");
// }
// 
// homePage(register(), login()) // register() and login() are callback functions  , homePage() is higher order function
// 
// //=====================
// 
// function display(getEmpDetails) {
//     console.log(getEmpDetails);
//     return getEmpDetails;
// }
// 
// let result=display(function () {
//     console.log("{ name: 'vivek ayan', role: 'developer', salary: 95000, email: 'vivek@TaskController.com' }")
// })
// 
// result()



function* generatorFun(){
    yield a=10;
    yield b=20;
    console.log("This is generator function");
    yield c=90;
}

let result=generatorFun()
console.log(result.next().value);
console.log(result.next().value);
console.log(result.next().value);
console.log(result.next());

