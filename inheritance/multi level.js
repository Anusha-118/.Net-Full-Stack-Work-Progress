"use strict";
class Demo {
    title = "Demo Super Class";
    display() {
        console.log("This is Display Function present in Demo Class");
    }
}
class Test extends Demo {
    testMethod() {
        console.log("this is the Test Method present in sub class");
    }
}
class Project extends Test {
    projectProperties() {
        console.log("Projecting all super class properties");
        let p2 = new Project();
        p2.display();
        p2.testMethod();
    }
}
let p1 = new Project();
p1.projectProperties();
p1.display();
p1.testMethod();
console.log(p1.title);
