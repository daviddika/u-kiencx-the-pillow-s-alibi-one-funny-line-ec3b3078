// The Pillow's Alibi: One Funny Line (program/v1).
//
// Candidate scoring, against the judge criteria in order
// (pillow defending itself for making its owner late,
// unexpected punchline, distinct pillow voice, immediate
// clarity, one crisp line inside 160 characters):
// - "Blame yourself: you bought 'extra plush' and then
//   acted betrayed by the plush." Tight and clear, but
//   the twist is visible from the first three words.
// - "You chose me over the alarm at seven, the calendar
//   at eight, and dignity at nine; I just provided the
//   venue." Good escalation, slightly list-like.
// - "Your head made a dent, your dreams made a case, and
//   I, a bag of feathers, was outvoted." Distinct voice,
//   but "made a case" drifts toward courtroom angles.
// - "You talk in your sleep, and last night you said
//   'wake me never'; I was only following instructions."
//   A real twist, less pillow-specific in its wording.
// - Chosen below: the pillow pleads its own stuffing.
//   Feathers-versus-authority is a grudge only a pillow
//   can hold, the clipboard is the unexpected final
//   image, and it avoids the saturated hostage, ransom,
//   warm-side, drool and memory-foam-courtroom angles.
//
// Node standard library only, deterministic, no network:
// validate the 1-to-160-character gate, then write the
// line to $MAKEFUN_OUTPUT_DIR or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I am stuffed with feathers, not authority; if you wanted discipline, you should have slept on a clipboard.";

const count = [...entry].length;
if (!entry.trim()) throw new Error("blank entry");
if (count < 1 || count > 160) {
  throw new Error(`${count} characters, outside the 1-to-160 gate`);
}
if (entry.includes("\n")) throw new Error("entry must be one line");
for (const part of [
  "stuffed with feathers, not authority",
  "wanted discipline",
  "slept on a clipboard.",
]) {
  if (!entry.includes(part)) throw new Error(`missing part ${part}`);
}

// Revision: pin the exact length so any later edit that
// pads the alibi toward the 160 cap, or drops a beat,
// fails loudly instead of silently changing the line.
if (count !== 106) throw new Error(`expected 106 characters, got ${count}`);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), entry, "utf8");
console.log(`wrote ${count} characters to ${join(destination, "entry.txt")}`);
