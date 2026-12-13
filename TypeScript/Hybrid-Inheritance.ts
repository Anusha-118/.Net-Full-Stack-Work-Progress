interface Employee {
    id?: string;
    name?: string;
    salary?: number;
    displayDetails(): void;
    calculateSalary(month: number): number;

}

interface Developer extends Employee {
    writeCode(): void;
    debugCode(): void;
}

interface Test extends Employee {
    manualTesting(): void;
    findBugs(): void;
}

interface SeniorDeveloper extends Developer {
    reviewCode(): void;
    designSystem(): void;
}

interface AutomationTester extends Test {
    writeTestScript(): void;
    executeScript(): void;
}

class ProjectLead implements SeniorDeveloper, AutomationTester {
    id:string;
    name:string;
    salary:number;

    constructor(id:string , name:string, salary:number){
        this.id=id; 
        this.name=name;
        this.salary=salary
    }

    displayDetails(): void { 
        console.log(`Employee Details [ 'ID :'`+this.id+" Name : "+this.name+" Salary :"+ this.salary);
        
    }
    calculateSalary(month: number): number {
        return this.salary * month;
    }
    writeTestScript(): void { 
        console.log("Automation engineer done the test script");
        
    }
    executeScript(): void {
        console.log(" executing Script....");

     }
    reviewCode(): void { }
    designSystem(): void { }
    manualTesting(): void { }
    findBugs(): void { }
    writeCode(): void { }
    debugCode(): void { }
}



let p1=new ProjectLead("EMP100","Kumar",56000);
p1.displayDetails()
console.log("15 Months Total salary: ",p1.calculateSalary(15));
p1.manualTesting()
p1.writeCode()