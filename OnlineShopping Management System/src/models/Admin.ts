import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";
import { Storage } from "../generics/Storage";

export class Admin extends User implements ProductOperations {
  constructor(
    id: number,
    name: string,
    email: string,
    private store: Storage<Product>
  ) {
    super(id, name, email);
  }

  getRole(): string {
    return "Admin";
  }

  addProduct(product: Product): void {
    this.store.add(product);
  }

  removeProduct(id: number): boolean {
    return this.store.remove(id);
  }

  listProducts(): Product[] {
    return this.store.getAll();
  }
}
