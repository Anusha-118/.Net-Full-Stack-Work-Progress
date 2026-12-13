
export class Department {
    public departmentId: number;
    public departmentName: string;
    public location?: string;

    constructor(
        id: number,
        name: string,
        location?: string
    ) {
        this.departmentId = id;
        this.departmentName = name;
        this.location = location;
    }

    public displayDepartment(): void {
        console.log("Department ID: " + this.departmentId);
        console.log("Department Name: " + this.departmentName);
        console.log("Location: " + (this.location || "Not specified"));
    }
}

export default Department;
