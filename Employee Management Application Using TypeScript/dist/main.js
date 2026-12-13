"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./models/Employee"));
const Department_1 = __importDefault(require("./models/Department"));
const Manager_1 = __importDefault(require("./models/Manager"));
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
// Create Employee Service
const service = new EmployeeService_1.default();
console.log("\n===== EMPLOYEE MANAGEMENT =====");
// Create Employees
const emp1 = new Employee_1.default(101, "Anusha", "anusha@gmail.com", 30000);
const emp2 = new Employee_1.default(102, "Rahul", "rahul@gmail.com", 35000);
// Add Employees
service.addEmployee(emp1);
service.addEmployee(emp2);
// Update Salary
service.updateSalary(101, 40000);
// Display Employees
console.log("\n===== EMPLOYEE DETAILS =====");
service.displayAllEmployees();
// Create Department
console.log("\n===== DEPARTMENT DETAILS =====");
const department = new Department_1.default(1, "Information Technology", "Hyderabad");
department.displayDepartment();
// Create Manager
console.log("\n===== MANAGER DETAILS =====");
const manager = new Manager_1.default(103, "Priya", "priya@gmail.com", 60000, 5);
manager.displayManagerDetails();
// TypeScript Types
console.log("\n===== TYPESCRIPT TYPES =====");
let employeeName = "Anusha";
let employeeAge = 22;
let isWorking = true;
let skills = ["Java", "TypeScript", "SQL"];
let employeeRole = "Developer";
let employeeInfo = {
    id: 101,
    name: employeeName,
    role: employeeRole
};
let employeeCode = "EMP101";
console.log("Name: " + employeeName);
console.log("Age: " + employeeAge);
console.log("Working: " + isWorking);
console.log("Skills: " + skills);
console.log("Role: " + employeeRole);
console.log("Employee Object:", employeeInfo);
console.log("Employee Code: " + employeeCode);
// Function with parameter and return type
function calculateBonus(salary) {
    return salary * 0.10;
}
console.log("Employee Bonus: Rs." + calculateBonus(emp1.salary));
console.log("\n===== APPLICATION COMPLETED =====");
