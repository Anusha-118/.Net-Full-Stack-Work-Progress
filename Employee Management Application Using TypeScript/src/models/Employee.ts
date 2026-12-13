
import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

@LogClass
export class Employee {

    @Required
    public employeeId!: number;

    @Required
    public employeeName!: string;

    @Required
    public email!: string;

    public salary: number;
    public isActive: boolean;

    constructor(
        id: number,
        name: string,
        email: string,
        salary: number
    ) {
        this.employeeId = id;
        this.employeeName = name;
        this.email = email;
        this.salary = salary;
        this.isActive = true;
    }

    public displayDetails(): void {
        console.log("Employee ID: " + this.employeeId);
        console.log("Employee Name: " + this.employeeName);
        console.log("Email: " + this.email);
        console.log("Salary: Rs." + this.salary);
        console.log("Active: " + this.isActive);
    }
}

export default Employee;
