export class Storage<T extends { id: number }> {
  private items: T[] = [];

  add(item: T): void {
    if (this.findById(item.id)) {
      throw new Error(`Item with id ${item.id} already exists`);
    }
    this.items.push(item);
  }

  remove(id: number): boolean {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) return false;
    this.items.splice(index, 1);
    return true;
  }

  findById(id: number): T | undefined {
    return this.items.find((item) => item.id === id);
  }

  getAll(): T[] {
    return [...this.items];
  }
}
