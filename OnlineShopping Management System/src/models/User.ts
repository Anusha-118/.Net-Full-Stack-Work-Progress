export abstract class User {
  constructor(
    public readonly id: number,
    public name: string,
    protected email: string
  ) {}

  abstract getRole(): string;

  getDetails(): string {
    return `${this.getRole()} #${this.id}: ${this.name} (${this.email})`;
  }
}
