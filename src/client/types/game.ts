export type Character = "child" | "pregnant" | "beggar";

export interface GameState {
  selectedCharacter: Character | null;
  reason: string;
  stage:
    | "home"
    | "playing"
    | "reason"
    | "analysis"
    | "result"
    | "community";
}