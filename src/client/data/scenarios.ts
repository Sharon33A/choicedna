export type Character = {
  id: string;
  name: string;
  emoji: string;
};

export type Scenario = {
  id: number;
  title: string;
  description: string;
  object: string;
  characters: Character[];
};

export const scenarios: Scenario[] = [
  {
    id: 1,
    title: "One Apple",
    description: "Only one person can receive the apple.",
    object: "🍎",
    characters: [
      {
        id: "child",
        name: "Crying Child",
        emoji: "👧"
      },
      {
        id: "pregnant",
        name: "Pregnant Woman",
        emoji: "🤰"
      },
      {
        id: "beggar",
        name: "Beggar",
        emoji: "🧔"
      }
    ]
  }
];