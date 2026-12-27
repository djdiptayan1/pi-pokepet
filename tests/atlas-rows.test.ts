import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("counts sprite sheet rows for v1, v2 and small sheets", () => {
	// renderer.js is a browser script with no exports, so lift the function out of it.
	const source = readFileSync(new URL("../extensions/electron/renderer.js", import.meta.url), "utf8");
	const match = source.match(/function atlasRows[\s\S]*?\n}/);
	assert.ok(match);
	const atlasRows = new Function(`return ${match[0]}`)();
	assert.equal(atlasRows(1536, 1872), 9);
	assert.equal(atlasRows(1536, 2288), 11);
	assert.equal(atlasRows(72, 81), 9);
});
