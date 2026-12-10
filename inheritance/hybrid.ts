
interface Employee {
    id(): void;
    Name(): void;
    salary(): void;
    displayDetails(): void;
    calculateSalary(): void;
}

interface Developer {
    writeCode(): void;
    debugCode(): void;
}

interface Test {
    manualTesting(): void;
    findBugs(): void;
}

interface AutomationTester {
    writeTestScript(): void;
    executeScript(): void;
}

interface ProjectLead {
    assignTasks(): void;
    monitorProject(): void;
    generateReport(): void;
}

class DeveloperEmployee implements Employee, Developer {

    id(): void {
        console.log("Employee ID: 101");
    }

    Name(): void {
        console.log("Name: Asha");
    }

    salary(): void {
        console.log("Salary: 30000");
    }

    displayDetails(): void {
        console.log("Employee Details");
    }

    calculateSalary(): void {
        console.log("Calculating Salary");
    }

    writeCode(): void {
        console.log("Developer writes code");
    }

    debugCode(): void {
        console.log("Developer debugs code");
    }

    reviewCode(): void {
        console.log("Reviewing code");
    }

    designSystem(): void {
        console.log("Designing system");
    }
}


let obj = new DeveloperEmployee();

obj.id();
obj.Name();
obj.salary();
obj.displayDetails();
obj.calculateSalary();
obj.writeCode();
obj.debugCode();
obj.reviewCode();
obj.designSystem();
