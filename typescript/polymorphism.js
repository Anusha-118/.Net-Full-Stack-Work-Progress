"use strict";
// class Amazon {
//     order(): void {
//         console.log("User Order something");
//     }
// }
// 
// class Cloths extends Amazon {
//     order1(): void {
//         console.log("User Ordering Cloths");
//     }
// }
// 
// class GroceryItems extends Amazon {
//     order2(): void {
//         console.log("User buy GroceryItems");
//     }
// }
// 
// class FootWear extends Amazon {
//     order3(): void {
//         console.log("User buy footWare");
//     }
// }
// 
// class User {
//     static buy(a1: Amazon) {
//         a1.order()
//         a1.order1();
//     }
// }
// 
// 
// 
// 
// User.buy(new Cloths());
// // User.buy(new FootWear());
// // User.buy(new GroceryItems());
class Demo1 {
    display() {
        console.log("HELLO");
    }
}
class Test extends Demo1 {
    getMethod() {
        console.log("Test Class");
    }
}
let t = new Test();
t.display();
