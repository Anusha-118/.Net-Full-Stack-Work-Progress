
export function LogClass<T extends { new (...args: any[]): {} }>(
    constructor: T
) {
    console.log("Class Decorator Executed: " + constructor.name);
}
