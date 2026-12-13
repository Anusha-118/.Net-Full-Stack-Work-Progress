"use strict";
class ProjectLead {
    id;
    name;
    salary;
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    displayDetails() {
        console.log(`Employee Details [ 'ID :'` + this.id + " Name : " + this.name + " Salary :" + this.salary);
    }
    calculateSalary(month) {
        return this.salary * month;
    }
    writeTestScript() {
        console.log("Automation engineer done the test script");
    }
    executeScript() {
        console.log(" executing Script....");
    }
    reviewCode() { }
    designSystem() { }
    manualTesting() { }
    findBugs() { }
    writeCode() { }
    debugCode() { }
}
let p1 = new ProjectLead("EMP100", "Kumar", 56000);
p1.displayDetails();
console.log("15 Months Total salary: ", p1.calculateSalary(15));
p1.manualTesting();
p1.writeCode();
