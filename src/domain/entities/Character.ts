export class Character {
  constructor(
    readonly id: string,
    readonly name: string,
    readonly species: string,
    readonly role: string,
    readonly status: "Alive" | "Dead" | "Unknown",
    readonly locationId: string,
    readonly episodes: string[],
    readonly image: string,
    readonly createdAt: Date = new Date()
  ) {}
}
