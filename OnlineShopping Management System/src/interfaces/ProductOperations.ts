import { Product } from "../models/Product";

export interface ProductOperations {
  addProduct(product: Product): void;
  removeProduct(id: number): boolean;
  listProducts(): Product[];
}
