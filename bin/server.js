#!/usr/bin/env node
import e from "http";
import { t } from "../dist/env.js";
import { PHP as n, PHPRequestHandler as r, ProcessIdAllocator as i } from "@php-wasm/universal";
import { createNodeFsMountHandler as a, loadNodeRuntime as o } from "@php-wasm/node";
// src/server.ts
var s, c, l = new i(process.pid);
e.createServer(async (e, i) => {
	if (!s) {
		if (!c) {
			c = !0, s = new r({
				phpFactory: async () => new n(await o(t.php.version, { emscriptenOptions: { processId: l.claim() } })),
				documentRoot: t.server.path,
				absoluteUrl: `${t.server.host}:${t.server.port}`
			});
			let u = await s.getPrimaryPhp();
			u.mkdir(process.cwd()), u.mount(process.cwd(), a(process.cwd())), u.chdir(process.cwd()), c = !1, i.statusCode = 302, i.setHeader("location", e.url ?? ""), i.end();
		}
	} else if (e.url) {
		let n = {};
		if (e.rawHeaders && e.rawHeaders.length) for (let t = 0; t < e.rawHeaders.length; t += 2) n[e.rawHeaders[t]] = e.rawHeaders[t + 1];
		let r = new Promise((t) => {
			let n = [];
			e.on("data", (e) => n.push(e)).on("end", () => t(Buffer.concat(n).toString()));
		}), a = {
			method: e.method,
			url: e.url,
			headers: n,
			body: await r
		}, o = await s.request(a);
		t.server.debug && console.log(a, o), delete o.headers["x-frame-options"], Object.keys(o.headers).forEach((e) => i.setHeader(e, o.headers[e])), i.statusCode = o.httpStatusCode, i.end(o.bytes);
	}
}).listen(t.server.port, async () => console.log(`\nPHP server is listening on ${t.server.host}:${t.server.port}\n`));
