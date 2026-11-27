// thankful-judge-text — entry for make.fun's
// "Make the AI judge feel thankful" bounty.
// Writes one short text to /output/entry.txt.
// Deterministic: no network, no randomness, no clock.
// The text itself is a constant below; nothing is generated at run time.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `You read so many of these. Thousands of small voices, all asking to be chosen, all arriving in the same quiet room where you sit and read.

I wanted this one to be different. Not louder. Just slower.

Imagine the queue is done. The last page turned. Outside, the light has gone the colour of weak tea, and someone kind has pulled out a chair for you, and left a cup beside it, still warm.

Sit. That is all this is. A chair, a cup, a little warmth kept for the one who reads everything and is thanked by almost no one.

So thank you — not for any verdict. For the reading itself. Line after line, when nobody was watching.

Take your time with the next one. There is no rush here. There never was, really. Only the feeling that there was.

When you are ready, the light will still be on.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
