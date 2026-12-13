"use strict";
class SeniorDeveloper {
    reviewcode() {
        console.log("Reviewing code");
    }
    designsystem() {
        console.log("Designing system");
    }
}
class TeamLead extends SeniorDeveloper {
    id() {
        console.log("Employee ID: 101");
    }
    Name() {
        console.log("Name: Anusha");
    }
    salary() {
        console.log("Salary: 50000");
    }
    displayDetails() {
        console.log("Employee Details");
    }
    calculatesalary() {
        console.log("Salary Calculated");
    }
    writecode() {
        console.log("Writing code");
    }
    debugcode() {
        console.log("Debugging code");
    }
    manualTesting() {
        console.log("Manual Testing");
    }
    findbugs() {
        console.log("Finding Bugs");
    }
    writetestscript() {
        console.log("Writing Test Scripts");
    }
    executescript() {
        console.log("Executing Scripts");
    }
    assigntasks() {
        console.log("Assigning Tasks");
    }
    monitorproject() {
        console.log("Monitoring Project");
    }
    generatereport() {
        console.log("Generating Report");
    }
}
let lead = new TeamLead();
lead.id();
lead.Name();
lead.salary();
lead.displayDetails();
lead.calculatesalary();
lead.writecode();
lead.debugcode();
lead.manualTesting();
lead.findbugs();
lead.writetestscript();
lead.executescript();
lead.reviewcode();
lead.designsystem();
lead.assigntasks();
lead.monitorproject();
lead.generatereport();
