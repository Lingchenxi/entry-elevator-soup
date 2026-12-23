// Round two rewrite after a mid-field first round finish.
// The soup carrier gives this pause a clear visual reason.
// Both hands full means no button pressing was possible.
// Sharing fear turns a delay into a small social rescue.
// Shorter than the previous entry by a wide margin here.
// First person voice keeps the elevator as the speaker.
// A concrete passenger beats an abstract mechanical fault.
// Revision pass one: soup detail confirmed as the hook.
// Revision pass two: final line locked for round two.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Sorry, the guy with the soup needed both hands and a moment where nobody asked him to share.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
