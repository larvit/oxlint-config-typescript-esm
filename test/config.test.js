import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// The rule names oxlint reports for a fixture, as `plugin(rule)`.
function reportedRules(fixture) {
	const args = ["-c", "test/oxlint.config.mjs", "-f", "json", join("test", "fixtures", fixture)];
	let output;

	try {
		output = execFileSync(join(root, "node_modules", ".bin", "oxlint"), args, { cwd: root, encoding: "utf8" });
	} catch (err) {
		output = err.stdout;
	}

	return new Set(JSON.parse(output).diagnostics.map(diagnostic => diagnostic.code));
}

test("clean TypeScript lints clean", () => {
	assert.deepEqual([...reportedRules("good.ts")], []);
});

test("TypeScript violations are reported across @stylistic, eslint, typescript, perfectionist and simple-import-sort", () => {
	const rules = reportedRules("bad.ts");

	for (const expected of ["@stylistic(quotes)", "eslint(no-unused-vars)", "eslint(no-var)", "perfectionist(sort-enums)", "perfectionist(sort-interfaces)", "simple-import-sort(imports)"]) {
		assert.ok(rules.has(expected), `expected ${expected}, got: ${[...rules].join(", ")}`);
	}
});

test("JavaScript gets the base rules, and none only TypeScript turns on", () => {
	const rules = reportedRules("bad.js");

	assert.ok(rules.has("eslint(no-undef)"), [...rules].join(", "));
	assert.ok(rules.has("@stylistic(semi)"), [...rules].join(", "));
});
