// let prices = [10, 20, 30, 40,501,5421,20,84241];
// 
// console.log(prices);
// 
// const mapResult = prices.map((x) => {
//     return x-x/10;
// }) 
// 
// console.log("Discounted Prices",mapResult);//[ 9, 18, 27, 36, 450.9, 4878.9, 18, 75816.9 ]
// 
// let filterPrices=mapResult.filter((cost)=>{
//     return cost>=20&&cost<=10000;
// })
// 
// 
// let productNames=["laptop", "mobile","tab", "ear phone","pen","cloths"]
// 
// let searchName="a";
// let filteredNames=productNames.filter((name)=>{
//     return name.includes(searchName)
// });
// console.log(filteredNames);
// 
// console.log("filterPrices: ",filterPrices);
// //[ 27, 36, 450.9, 4878.9 ]
// let t=filterPrices.reduce((x, acc)=>{
//     return x+acc;
// },100)
// console.log(t);//5492.799999999999
// 


const originalPrices = [450, 20, 45, 30, 65]

const mappedPrices = originalPrices.map((prices) => {
    return prices + 150;
})
console.log(mappedPrices);

const filteredPrices = mappedPrices.filter((price) => {
    return price > 50 && price < 450;
})
console.log(filteredPrices);

totalPrice = filteredPrices.reduce((x, y) => {
    return x + y;
})
console.log(totalPrice);