import { join } from "node:path";
import { readFileSync } from "node:fs";

enum Colour { Red = "red", Blue = "blue" }

interface Reading { size: number; path: string }

var unused: Reading = { size: readFileSync(join("a", 'b')).length, path: "" };

export { Colour };
