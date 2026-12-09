
interface Employee {
    id(): void;
    Name(): void;
    salary(): void;
    displayDetails(): void;
    calculatesalary(): void;
}

interface Developer {
    writecode(): void;
    debugcode(): void;
}

interface Test {
    manualTesting(): void;
    findbugs(): void;
}

interface Automationtester {
    writetestscript(): void;
    executescript(): void;
}

interface Projectlead extends Employee, Developer, Test, Automationtester {
    assigntasks(): void;
    monitorproject(): void;
    generatereport(): void;
}

class SeniorDeveloper implements Projectlead {

    id(): void {
        console.log("Employee ID: 101");
    }

    Name(): void {
        console.log("Name: Anusha");
    }

    salary(): void {
        console.log("Salary: 50000");
    }

    displayDetails(): void {
        console.log("Employee Details");
    }

    calculatesalary(): void {
        console.log("Salary Calculated");
    }

    writecode(): void {
        console.log("Writing code");
    }

    debugcode(): void {
        console.log("Debugging code");
    }

    manualTesting(): void {
        console.log("Manual Testing");
    }

    findbugs(): void {
        console.log("Finding Bugs");
    }

    writetestscript(): void {
        console.log("Writing Test Scripts");
    }

    executescript(): void {
        console.log("Executing Scripts");
    }

    reviewcode(): void {
        console.log("Reviewing Code");
    }

    designsystem(): void {
        console.log("Designing System");
    }

    assigntasks(): void {
        console.log("Assigning Tasks");
    }

    monitorproject(): void {
        console.log("Monitoring Project");
    }

    generatereport(): void {
        console.log("Generating Report");
    }
}

let senior = new SeniorDeveloper();

senior.id();
senior.Name();
senior.salary();
senior.displayDetails();
senior.calculatesalary();
senior.writecode();
senior.debugcode();
senior.manualTesting();
senior.findbugs();
senior.writetestscript();
senior.executescript();
senior.reviewcode();
senior.designsystem();
senior.assigntasks();
senior.monitorproject();
senior.generatereport();
