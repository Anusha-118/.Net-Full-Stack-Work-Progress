import { Product } from "../models/Product";

export class ShoppingUtils {
  static calculateTotal(products: readonly Product[]): number {
    return products.reduce((total, p) => total + p.price, 0);
  }

  static formatPrice(amount: number): string {
    return `₹${amount.toLocaleString("en-IN")}`;
  }
}
