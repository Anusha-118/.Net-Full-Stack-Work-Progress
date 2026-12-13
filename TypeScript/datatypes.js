"use strict";
let age = 50;
// age="HELLO" not possible to store 
console.log(age);
var collegeName = "srgce";
collegeName = "RVIT";
console.log(collegeName);
// object datatype 
let obj = {
    name: "ravi",
    role: "developer"
};
obj.name = "rani";
console.log(obj);
;
let productDetails = {
    productName: "laptop",
    price: 10,
    brand: "hp",
    ratings: 4.5,
    description: ""
};
console.log(typeof productDetails);
let isActive = true;
console.log(isActive);
let arr = [10, 20, 30, 40];
let arr3 = [true, false];
console.log(arr);
const arr1 = [10, "hello", null];
let salary;
salary = 20;
salary = true;
console.log(salary);
let address;
address = "gudivada";
address = 100;
console.log(address);
let a = null;
let b = undefined;
console.log(a);
console.log(b);
class Display {
    getDetails() {
        return [10, 20, 30, 40];
    }
}
let d1 = new Display();
console.log(d1.getDetails());
let stdDetails = {
    stdName: "teja",
    fees: 20000,
    course: "Angular",
    isActive: true
};
class WhatsappReleaseVersion {
    sendMessage() {
        console.log("Sending text Msg");
    }
    voiceCall() {
        return "Voice Call doing";
    }
}
let v1 = new WhatsappReleaseVersion();
v1.sendMessage();
console.log(v1.voiceCall());
let emp1;
let skills;
skills = ["html", "css", "js"];
console.log(skills);
skills = "typescript";
console.log(skills);
