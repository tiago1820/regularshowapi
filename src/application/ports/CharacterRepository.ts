import { Character } from "../../domain/entities/Character";

export interface CharacterRepository {
  getById(id: string): Promise<Character | null>;
  getAll(skip?: number, limit?: number): Promise<Character[]>;
  searchByName(name: string): Promise<Character[]>;
  save(character: Character): Promise<void>;
}
