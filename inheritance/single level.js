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
let t1 = new Test();
t1.display();
t1.testMethod();
console.log(t1.title);
