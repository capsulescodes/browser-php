#!/usr/bin/env node
import { PHP as e, sandboxedSpawnHandlerFactory as t } from "@php-wasm/universal";
import { createNodeFsMountHandler as n, loadNodeRuntime as r } from "@php-wasm/node";
import { t as i } from "../dist/env.js";
// src/cli.ts
var a = new e(await r(i.php.version, { emscriptenOptions: {
	ENV: {
		...process.env,
		TERM: i.php.cli
	},
	processId: process.pid
} }));
a.mkdir(process.cwd()), a.mount(process.cwd(), n(process.cwd())), a.chdir(process.cwd()), await a.setSpawnHandler(t(async () => ({
	php: a,
	reap: () => {}
})));
var o = process.argv.slice(2), s = await a.cli(["php", ...o]);
s.stderr.pipeTo(new WritableStream({ write(e) {
	process.stderr.write(e);
} })), s.stdout.pipeTo(new WritableStream({ write(e) {
	process.stdout.write(e);
} })), s.exitCode.finally(() => setTimeout(() => process.exit(0), 100));
var c = process.stderr.write;
process.stderr.write = function(e, t, n) {
	return typeof e == "string" && (e.includes("Program terminated with exit(0)") || e.includes("ErrorEvent")) ? !0 : c.call(process.stderr, e, t, n);
};
