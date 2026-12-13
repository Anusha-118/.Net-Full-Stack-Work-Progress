import { Admin } from "./models/Admin";
import { Customer } from "./models/Customer";
import { Product } from "./models/Product";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

const store = new Storage<Product>();
const admin = new Admin(1, "Asha", "asha@example.com", store);
const customer = new Customer(2, "Ravi", "ravi@example.com");

admin.addProduct(new Product(101, "Laptop", 55000, 5));
admin.addProduct(new Product(102, "Mouse", 600, 20));

console.log(admin.getDetails());
console.log(customer.getDetails());

console.log("\nProducts:");
for (const p of admin.listProducts()) {
  console.log(`- ${p.name}: ${ShoppingUtils.formatPrice(p.price)} (stock: ${p.stock})`);
}

for (const p of admin.listProducts()) {
  customer.addToCart(p);
}

const total = ShoppingUtils.calculateTotal(customer.getCart());
console.log(`\nCart total: ${ShoppingUtils.formatPrice(total)}`);
