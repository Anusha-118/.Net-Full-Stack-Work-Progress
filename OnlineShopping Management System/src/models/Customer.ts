import { User } from "./User";
import { Product } from "./Product";

export class Customer extends User {
  private cart: Product[] = [];

  getRole(): string {
    return "Customer";
  }

  addToCart(product: Product): boolean {
    if (product.stock <= 0) return false;
    product.stock--;
    this.cart.push(product);
    return true;
  }

  getCart(): readonly Product[] {
    return this.cart;
  }
}
