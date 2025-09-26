
import { CharacterRepository } from "../../application/ports/CharacterRepository";
import { Character } from "../../domain/entities/Character";
import { DynamoDBClient, GetItemCommand, PutItemCommand } from "@aws-sdk/client-dynamodb";
import { marshall, unmarshall } from "@aws-sdk/util-dynamodb";

export class DynamoCharacterRepository implements CharacterRepository {
  constructor(private client: DynamoDBClient, private tableName: string) {}

  async getById(id: string): Promise<Character | null> {
    const result = await this.client.send(
      new GetItemCommand({
        TableName: this.tableName,
        Key: marshall({ PK: `CHARACTER#${id}`, SK: "PROFILE" }),
      })
    );
    if (!result.Item) return null;
    const item = unmarshall(result.Item);
    return new Character(
      id,
      item.name,
      item.species,
      item.role,
      item.status,
      item.locationId,
      item.episodes,
      item.image,
      new Date(item.createdAt)
    );
  }

  async list(): Promise<Character[]> {
    return []; // implementar luego
  }

  async searchByName(name: string): Promise<Character[]> {
    return []; // implementar luego
  }

  async save(character: Character): Promise<void> {
  await this.client.send(
    new PutItemCommand({
      TableName: this.tableName,
      Item: marshall({
        PK: `CHARACTER#${character.id}`,
        SK: "PROFILE",
        name: character.name,
        species: character.species,
        role: character.role,
        status: character.status,
        locationId: character.locationId,
        episodes: character.episodes,
        image: character.image,
        createdAt: character.createdAt.toISOString(),
      }),
    })
  );
}

}
