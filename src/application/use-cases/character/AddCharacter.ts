
import { CharacterRepository } from "../../ports/CharacterRepository";
import { Character } from "../../../domain/entities/Character";

interface AddCharacterInput {
  id: string;
  name: string;
  species: string;
  role: string;
  status: string;
  locationId: string;
  episodes: string[];
  image: string;
}

export class AddCharacter {
  constructor(private characterRepo: CharacterRepository) {}

  async execute(input: AddCharacterInput): Promise<Character> {
    const character = new Character(
      input.id,
      input.name,
      input.species,
      input.role,
      input.status,
      input.locationId,
      input.episodes,
      input.image,
      new Date()
    );

    await this.characterRepo.save(character);

    return character;
  }
}
