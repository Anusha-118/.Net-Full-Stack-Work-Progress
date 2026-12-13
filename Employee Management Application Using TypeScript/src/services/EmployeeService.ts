
import Employee from "../models/Employee";
import { LogMethod } from "../decorators/LogMethod";

export type EmployeeRole = "Developer" | "Manager" | "Tester";

export interface EmployeeInfo {
    id: number;
    name: string;
    role: EmployeeRole;
}

export class EmployeeService {

    private employees: Employee[] = [];

    @LogMethod
    public addEmployee(employee: Employee): void {
        this.employees.push(employee);
        console.log("Employee added successfully!");
    }

    @LogMethod
    public updateSalary(id: number, newSalary: number): void {
        const employee = this.employees.find(
            emp => emp.employeeId === id
        );

        if (employee) {
            employee.salary = newSalary;
            console.log("Salary updated successfully!");
        } else {
            console.log("Employee not found!");
        }
    }

    public viewEmployees(): Employee[] {
        return this.employees;
    }

    public displayAllEmployees(): void {
        this.employees.forEach(employee => {
            employee.displayDetails();
            console.log("----------------------");
        });
    }
}

export default EmployeeService;
