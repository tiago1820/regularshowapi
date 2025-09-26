
import { CharacterRepository } from "../../ports/CharacterRepository";
import { Character } from "../../../domain/entities/Character";

export class GetAllCharacters {
  constructor(private characterRepo: CharacterRepository) {}

  async execute(): Promise<Character[]> {
    return await this.characterRepo.getAll();
  }
}
