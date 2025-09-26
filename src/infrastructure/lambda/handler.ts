import { APIGatewayProxyHandler } from "aws-lambda";
import { repoSingleton } from "../persistence/repoSingleton";
import { GetCharacter } from "../../application/use-cases/character/GetCharacter";
import { AddCharacter } from "../../application/use-cases/character/AddCharacter";
import { GetAllCharacters } from "../../application/use-cases/character/GetAllCharacters"

export const router: APIGatewayProxyHandler = async (event) => {
  // HTTP API v2
  const path = event.rawPath;
  const method = event.requestContext?.http?.method;

  // GET /character/{id}
  if (path?.startsWith("/character/") && method === "GET") {
    const id = path.split("/")[2];
    const character = await new GetCharacter(repoSingleton.characterRepository).execute(id);
    return { statusCode: 200, body: JSON.stringify(character) };
  }

  // POST /character
  if (path === "/character" && method === "POST") {
    if (!event.body) {
      return { statusCode: 400, body: "Body is required" };
    }

    const input = JSON.parse(event.body);
    const character = await new AddCharacter(repoSingleton.characterRepository).execute(input);

    return { statusCode: 201, body: JSON.stringify(character) };
  }

  // GET /characters
  if (path === "/characters" && method === "GET") {
    const characters = await new GetAllCharacters(repoSingleton.characterRepository).execute();
    return { statusCode: 200, body: JSON.stringify(characters) };
  }

  // Si no coincide con nada
  return { statusCode: 404, body: "Not Found" };
};
