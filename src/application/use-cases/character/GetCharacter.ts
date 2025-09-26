// Archivo: src/application/use-cases/character/GetCharacter.ts

import { CharacterRepository } from "../../ports/CharacterRepository";
import { Character } from "../../../domain/entities/Character";

export class GetCharacter {
  constructor(private characterRepo: CharacterRepository) {}

  async execute(id: string): Promise<Character | null> {
    return this.characterRepo.getById(id);
  }
}
