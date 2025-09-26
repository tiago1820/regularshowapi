
import { DynamoCharacterRepository } from "./DynamoCharacterRepository";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";

const client = new DynamoDBClient({
  region: "us-east-1",
  endpoint: process.env.DYNAMODB_ENDPOINT || undefined, 
});

const tableName = process.env.TABLE_NAME;

// Instancia del repositorio de Character
export const repoSingleton = {
  characterRepository: new DynamoCharacterRepository(client, tableName),
  // Luego podrás agregar:
  // episodeRepository: new DynamoEpisodeRepository(client, tableName),
  // locationRepository: new DynamoLocationRepository(client, tableName)
  
};
