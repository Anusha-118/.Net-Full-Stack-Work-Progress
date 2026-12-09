"use strict";
class Demo {
    title = "Demo Super Class";
    display() {
        console.log("This is Display function present in Demo Class");
    }
}
class Test extends Demo {
    testMethod() {
        console.log("This is Test Method Present in Sub Class");
    }
}
class Project extends Test {
    projectProperties() {
        console.log("Projecting all super class properties");
        this.display();
        this.testMethod();
    }
}
let p1 = new Project();
p1.projectProperties();
