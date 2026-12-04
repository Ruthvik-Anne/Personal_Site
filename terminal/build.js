// Writes terminal/me.txt (ANSI) and terminal/me.plain.txt (no colour).
// Usage: node terminal/build.js
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import { staticText, compactText } from "./profile.js";

const here = dirname(fileURLToPath(import.meta.url));
writeFileSync(join(here, "me.txt"), staticText({ color: true }));
writeFileSync(join(here, "me.plain.txt"), staticText({ color: false }));
writeFileSync(join(here, "me.compact.txt"), compactText({ color: true }));
// Short alias served at <site>/me (extensionless; curl prints it, browsers download it).
writeFileSync(join(here, "..", "me"), staticText({ color: true }));
console.log("wrote terminal/me.txt, terminal/me.plain.txt and ./me");
