"use strict";
class Demo {
    title = "Demo super class";
    display() {
        console.log("hello how are you doing?");
    }
}
class Test extends Demo {
    testMethod() {
        console.log("how everyone are doing good!!!");
    }
}
class Project extends Test {
    projectproperties() {
        console.log("helloo Sir");
        t1.display();
        t1.testMethod();
        console.log(t1.title);
    }
}
let t1 = new Project();
t1.display();
t1.testMethod();
t1.projectproperties();
console.log(t1.title);
