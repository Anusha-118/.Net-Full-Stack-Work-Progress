let age: Number = 50;
// age="HELLO" not possible to store 
console.log(age);


var collegeName: string = "srgce";
collegeName = "RVIT"
console.log(collegeName);


// object datatype 

let obj = {
    name: "ravi",
    role: "developer"
}

obj.name = "rani"
console.log(obj);



interface ProductTypes {
    productName: string,
    price: number,
    brand: string,
    ratings: number,
    description: string
};

let productDetails: ProductTypes = {
    productName: "laptop",
    price: 10,
    brand: "hp",
    ratings: 4.5,
    description: ""
}
console.log(typeof productDetails);


let isActive: boolean = true;

console.log(isActive);


let arr: Array<number> = [10, 20, 30, 40];
let arr3: boolean[] = [true, false]

console.log(arr);

const arr1: Array<any> = [10, "hello", null]

let salary: any;
salary = 20;
salary = true;
console.log(salary);

let address: unknown;
address = "gudivada";
address = 100;
console.log(address);


let a: null = null;
let b: undefined = undefined

console.log(a);
console.log(b);

class Display {
    public getDetails(): Array<number> {
        return [10, 20, 30, 40]
    }
}

let d1: Display = new Display();

console.log(d1.getDetails());


let stdDetails: {
    stdName: string,
    fees: number,
    course: string,
    isActive: boolean
} = {
    stdName: "teja",
    fees: 20000,
    course: "Angular",
    isActive: true
}



interface Whatsapp {
    sendMessage(): void;
    voiceCall(): string;
}

class WhatsappReleaseVersion implements Whatsapp {
    sendMessage(): void{
        console.log("Sending text Msg");
    }
    voiceCall():string{
        return "Voice Call doing"
    }
}

let v1:Whatsapp=new WhatsappReleaseVersion();

v1.sendMessage()
console.log(v1.voiceCall());


type empDetails={
    empName:string ,
    role:string , 
    skills:string[],
    address:{city:string, zipcode:number},
    salary:number
}

let emp1:empDetails;



//unions 
let skills:string|string[]|null;

skills=["html","css","js"]
console.log(skills);
skills="typescript"
console.log(skills);


interface PersonalDetails{
    name:string ,
    email:string 
}
interface officeDetails{
    companyName:string ,
    address:string
}

let employeeDetails:PersonalDetails&officeDetails
employeeDetails={
    name:"vivek",
    companyName:"HCL Tech",
    email:"vivek@gmail.com",
    address:"vijayawada"
}