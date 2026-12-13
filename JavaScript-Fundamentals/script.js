
// ==========================================
// 1. JAVASCRIPT INTRODUCTION & TOKENS
// ==========================================

// Identifiers
let studentName = "Anusha";
let studentAge = 21;

// Keywords: let, const, var
// Literals: "Anusha", 21, true
// Operators: +, -, *, =
// Separators: (), {}, [], ;
// Comments: Single-line and multi-line comments

console.log("===== JAVASCRIPT TOKENS =====");
console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);

let totalMarks = 450;
let percentage = totalMarks / 500 * 100;

console.log("Percentage:", percentage);


// ==========================================
// 2. VARIABLES: var, let and const
// ==========================================

console.log("===== VARIABLES =====");

// var example
var college = "Gudlavalleru Engineering College";
var college = "GEC";
college = "Gudlavalleru";

console.log("College:", college);

// let example
let course = "Information Technology";
course = "Computer Science";

console.log("Course:", course);

// const example
const batch = 2027;

console.log("Batch:", batch);

// var, let and const differences
// var: Can be redeclared and reassigned.
// let: Cannot be redeclared in the same scope, but can be reassigned.
// const: Cannot be redeclared or reassigned.


// ==========================================
// 3. HOISTING
// ==========================================

console.log("===== HOISTING =====");

// var hoisting
console.log("Var before declaration:", student);

var student = "Anusha";

// let hoisting
try {
    console.log(letStudent);
} catch (error) {
    console.log("Let Hoisting:", error.message);
}

let letStudent = "Anusha";

// const hoisting
try {
    console.log(constStudent);
} catch (error) {
    console.log("Const Hoisting:", error.message);
}

const constStudent = "Anusha";


// ==========================================
// 4. JAVASCRIPT DATA TYPES
// ==========================================

console.log("===== DATA TYPES =====");

let numberValue = 100;
let stringValue = "Anusha";
let booleanValue = true;
let undefinedValue;
let nullValue = null;
let bigIntValue = 12345678901234567890n;
let symbolValue = Symbol("studentId");

let objectValue = {
    name: "Anusha",
    age: 21,
    course: "IT"
};

console.log("Number:", numberValue, typeof numberValue);
console.log("String:", stringValue, typeof stringValue);
console.log("Boolean:", booleanValue, typeof booleanValue);
console.log("Undefined:", undefinedValue, typeof undefinedValue);
console.log("Null:", nullValue, typeof nullValue);
console.log("BigInt:", bigIntValue, typeof bigIntValue);
console.log("Symbol:", symbolValue, typeof symbolValue);
console.log("Object:", objectValue, typeof objectValue);


// ==========================================
// 5. ARRAYS AND BUILT-IN METHODS
// ==========================================

console.log("===== ARRAY METHODS =====");

// Creating an array with 10 students

let students = [
    "Anusha",
    "Rahul",
    "Priya",
    "Kiran",
    "Sneha",
    "Arjun",
    "Divya",
    "Ravi",
    "Meena",
    "Suresh"
];

console.log("Original Array:", students);


// 1. push() - Adds element at the end

students.push("Harika");
console.log("After push():", students);


// 2. pop() - Removes last element

students.pop();
console.log("After pop():", students);


// 3. shift() - Removes first element

students.shift();
console.log("After shift():", students);


// 4. unshift() - Adds element at the beginning

students.unshift("Anusha");
console.log("After unshift():", students);


// 5. slice() - Returns selected elements

let selectedStudents = students.slice(0, 3);
console.log("After slice():", selectedStudents);


// 6. splice() - Adds or removes elements

students.splice(2, 1, "Pallavi");
console.log("After splice():", students);


// 7. indexOf() - Returns element index

console.log("Index of Rahul:", students.indexOf("Rahul"));


// 8. includes() - Checks whether element exists

console.log("Includes Priya:", students.includes("Priya"));


// 9. join() - Converts array into string

console.log("After join():", students.join(", "));


// 10. concat() - Combines two arrays

let newStudents = ["Vijay", "Ajay"];

let allStudents = students.concat(newStudents);
console.log("After concat():", allStudents);


// 11. reverse() - Reverses array

let reverseStudents = [...students].reverse();
console.log("After reverse():", reverseStudents);


// 12. sort() - Sorts array alphabetically

let sortedStudents = [...students].sort();
console.log("After sort():", sortedStudents);


// 13. forEach() - Executes function for each element

console.log("Using forEach():");

students.forEach(function(name) {
    console.log(name);
});


// 14. map() - Creates a new modified array

let upperCaseStudents = students.map(function(name) {
    return name.toUpperCase();
});

console.log("Using map():", upperCaseStudents);


// 15. filter() - Filters elements based on condition

let filteredStudents = students.filter(function(name) {
    return name.length > 5;
});

console.log("Using filter():", filteredStudents);


// 16. find() - Finds first matching element

let foundStudent = students.find(function(name) {
    return name.startsWith("S");
});

console.log("Using find():", foundStudent);



// DISPLAY STUDENT INFORMATION IN HTML


document.getElementById("studentInfo").innerHTML = `
    <p><b>Name:</b> ${studentName}</p>
    <p><b>Age:</b> ${studentAge}</p>
    <p><b>College:</b> ${college}</p>
    <p><b>Course:</b> ${course}</p>
    <p><b>Batch:</b> ${batch}</p>
    <p><b>Total Students:</b> ${students.length}</p>
`;

document.getElementById("output").textContent =
    "Student Information Management Application Loaded Successfully!";

console.log("===== APPLICATION COMPLETED SUCCESSFULLY =====");
