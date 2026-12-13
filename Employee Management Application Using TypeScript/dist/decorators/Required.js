"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
function Required(target, propertyName) {
    const values = new WeakMap();
    Object.defineProperty(target, propertyName, {
        get: function () {
            return values.get(this);
        },
        set: function (value) {
            if (value === null ||
                value === undefined ||
                value === "") {
                console.log(propertyName + " is required!");
                return;
            }
            values.set(this, value);
            console.log(propertyName + " validation successful.");
        },
        enumerable: true,
        configurable: true
    });
}
