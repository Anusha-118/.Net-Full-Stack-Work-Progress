
export function Required(target: any, propertyName: string) {

    const values = new WeakMap<object, any>();

    Object.defineProperty(target, propertyName, {
        get: function () {
            return values.get(this);
        },

        set: function (value: any) {
            if (
                value === null ||
                value === undefined ||
                value === ""
            ) {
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
