
import Employee from "./Employee";

export default class Manager extends Employee {

    public teamSize: number;

    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        teamSize: number
    ) {
        super(id, name, email, salary);
        this.teamSize = teamSize;
    }

    public displayManagerDetails(): void {
        this.displayDetails();
        console.log("Team Size: " + this.teamSize);
    }
}
