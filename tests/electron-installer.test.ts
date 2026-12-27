import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { resolveElectronBinary } from "../extensions/electron-installer";

test("finds an electron hoisted beside the package", () => {
	const root = mkdtempSync(join(tmpdir(), "pokepet-"));
	const electron = join(root, "node_modules", "electron");
	const pkg = join(root, "node_modules", "pi-pokepet");
	mkdirSync(join(electron, "dist"), { recursive: true });
	mkdirSync(pkg, { recursive: true });
	writeFileSync(join(electron, "package.json"), "{}");
	writeFileSync(join(electron, "path.txt"), "bin");
	writeFileSync(join(electron, "dist", "bin"), "");
	assert.match(resolveElectronBinary(pkg) ?? "", /electron\/dist\/bin$/);
	rmSync(root, { recursive: true });
});
