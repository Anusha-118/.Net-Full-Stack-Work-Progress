let OriginalPrices = [450, 20, 45, 30, 65];

// Add 150 to each price
let prices = OriginalPrices.map(price => price + 150);

console.log("Updated Prices:", prices);

// Filter prices greater than 50 and less than 450
let filteredPrices = prices.filter(price => price > 50 && price < 450);

console.log("Filtered Prices:", filteredPrices);

// Calculate total sum
let total = filteredPrices.reduce((sum, price) => sum + price, 0);

console.log("Total Sum:", total);