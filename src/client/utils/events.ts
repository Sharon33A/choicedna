type Character = "child" | "pregnant" | "beggar";

type ChoiceListener = (character: Character) => void;

const listeners: ChoiceListener[] = [];

export function onChoice(listener: ChoiceListener) {
  listeners.push(listener);

  return () => {
    const index = listeners.indexOf(listener);
    if (index >= 0) listeners.splice(index, 1);
  };
}

export function emitChoice(character: Character) {
  listeners.forEach((listener) => listener(character));
}