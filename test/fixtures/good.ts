import { readFileSync } from "node:fs";
import { join } from "node:path";

enum Colour {
	Blue = "blue",
	Red = "red",
}

interface Reading {
	path: string;
	size: number;
}

type Shape = { height: number; width: number };

export function readSize(dir: string, name: string): Reading {
	const path = join(dir, name);

	return { path, size: readFileSync(path).length };
}

export const area = (shape: Shape): number => shape.height * shape.width;

export { Colour };
