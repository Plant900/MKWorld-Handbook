/**
 * Display text for data values. Data uses kebab-case IDs ("very-hard",
 * "golden-mushroom"); the UI shows readable words.
 *
 * `Record<Item, string>` means "an object with exactly one string for every
 * Item": add a new item to the type and this file stops compiling until it
 * gets a name. https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type
 */
import type { Difficulty, Item, Method, Priority } from "../../types";

export const ITEM_NAMES: Record<Item, string> = {
  mushroom: "Mushroom",
  "golden-mushroom": "Golden Mushroom",
  feather: "Feather",
  boo: "Boo",
  star: "Star",
  "bullet-bill": "Bullet Bill",
  "mega-mushroom": "Mega Mushroom",
};

export const DIFFICULTY_NAMES: Record<Difficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  "very-hard": "Very hard",
};

export const PRIORITY_NAMES: Record<Priority, string> = {
  essential: "Essential",
  recommended: "Recommended",
  optional: "Optional",
};

/** "Itemless", "Mushroom", "2× Mushroom", "Mushroom + Feather". */
export function methodLabel(method: Method): string {
  if (method.items.length === 0) return "Itemless";
  return method.items
    .map(({ item, count }) =>
      count > 1 ? `${count}× ${ITEM_NAMES[item]}` : ITEM_NAMES[item],
    )
    .join(" + ");
}
