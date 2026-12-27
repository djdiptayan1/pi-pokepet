import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { ensureElectronBinary, resolveElectronBinary } from "../extensions/electron-installer.ts";

// npm's usual layout: electron sits beside the package, not inside it.
function hoisted(t: TestContext) {
	const root = realpathSync(mkdtempSync(join(tmpdir(), "pokepet-")));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	const electron = join(root, "node_modules", "electron");
	const pkg = join(root, "node_modules", "pi-pokepet");
	mkdirSync(electron, { recursive: true });
	mkdirSync(pkg, { recursive: true });
	writeFileSync(join(electron, "package.json"), "{}");
	return { electron, pkg, bin: join(electron, "dist", "bin") };
}

test("downloads into a hoisted electron with its own install.js", async (t) => {
	const { electron, pkg, bin } = hoisted(t);
	writeFileSync(
		join(electron, "install.js"),
		'const fs = require("fs"); fs.mkdirSync("dist"); fs.writeFileSync("dist/bin", ""); fs.writeFileSync("path.txt", "bin");',
	);
	assert.equal(resolveElectronBinary(pkg), null);
	assert.equal(await ensureElectronBinary({ packageDir: pkg, log: () => {} }), true);
	assert.equal(resolveElectronBinary(pkg), bin);
});
