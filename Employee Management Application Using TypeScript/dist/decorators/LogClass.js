"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
function LogClass(constructor) {
    console.log("Class Decorator Executed: " + constructor.name);
}
