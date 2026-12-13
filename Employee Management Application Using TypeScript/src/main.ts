
import Employee from "./models/Employee";
import Department from "./models/Department";
import Manager from "./models/Manager";
import EmployeeService, {
    EmployeeInfo,
    EmployeeRole
} from "./services/EmployeeService";

// Create Employee Service
const service = new EmployeeService();

console.log("\n===== EMPLOYEE MANAGEMENT =====");

// Create Employees
const emp1 = new Employee(
    101,
    "Anusha",
    "anusha@gmail.com",
    30000
);

const emp2 = new Employee(
    102,
    "Rahul",
    "rahul@gmail.com",
    35000
);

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

const department = new Department(
    1,
    "Information Technology",
    "Hyderabad"
);

department.displayDepartment();

// Create Manager
console.log("\n===== MANAGER DETAILS =====");

const manager = new Manager(
    103,
    "Priya",
    "priya@gmail.com",
    60000,
    5
);

manager.displayManagerDetails();

// TypeScript Types
console.log("\n===== TYPESCRIPT TYPES =====");

let employeeName: string = "Anusha";
let employeeAge: number = 22;
let isWorking: boolean = true;

let skills: string[] = ["Java", "TypeScript", "SQL"];

let employeeRole: EmployeeRole = "Developer";

let employeeInfo: EmployeeInfo = {
    id: 101,
    name: employeeName,
    role: employeeRole
};

let employeeCode: number | string = "EMP101";

console.log("Name: " + employeeName);
console.log("Age: " + employeeAge);
console.log("Working: " + isWorking);
console.log("Skills: " + skills);
console.log("Role: " + employeeRole);
console.log("Employee Object:", employeeInfo);
console.log("Employee Code: " + employeeCode);

// Function with parameter and return type
function calculateBonus(salary: number): number {
    return salary * 0.10;
}

console.log(
    "Employee Bonus: Rs." + calculateBonus(emp1.salary)
);

console.log("\n===== APPLICATION COMPLETED =====");
