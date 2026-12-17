import type { Method } from "../../types";
import { methodLabel } from "./labels";

/**
 * YOUR TASK: the row of buttons for picking a method ("Itemless",
 * "Mushroom", ...). See the task notes from Claude for the full list.
 *
 * This is a *controlled* component: it doesn't keep its own state. The
 * parent (ShortcutCard) owns `selected` and passes it in; when the user
 * clicks, this component reports it by calling `onSelect`, and the parent
 * updates its state and re-renders us with the new `selected`.
 */
interface MethodSwitcherProps {
  methods: Method[];
  /** Index into `methods` of the method being shown. */
  selected: number;
  /** Call this with a method's index when the user picks it. */
  onSelect: (index: number) => void;
}

export function MethodSwitcher({
  methods,
  selected,
  onSelect,
}: MethodSwitcherProps) {
  return (
    <div>
      {methods.map((method, index) => (
        <button
          key={index}
          type="button"
          aria-pressed={selected === index ? true : false}
          onClick={() => onSelect(index)}
        >
          {methodLabel(method)}
        </button>
      ))}
    </div>
  );
}
