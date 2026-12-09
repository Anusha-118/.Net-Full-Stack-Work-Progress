let obj = {
    name: "ravi",
    role: "user",
    password: "user@123@",
}
console.log(obj);

let jsonString = JSON.stringify(obj)
console.log(jsonString);

console.log(JSON.parse(jsonString));




// 

let arr = [10, 20, 30, 40];
let str = "javascript"

//for-of loop
for (v of str) {
    console.log(v);
}


//for-in loop
for (i in str) {
    console.log(i);
}

//forEach() loop
arr.forEach((x, y, z)=>{
    console.log(x,y,z);
})


window.confirm("HELLO")