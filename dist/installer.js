#!/usr/bin/env node
import e from "fs";
import t from "https";
import { t as n } from "./env.js";
process.env.INIT_CWD === process.cwd() && !process.env.VITEST && process.exit(), t.get(`https://getcomposer.org/download/${n.composer.version}/composer.phar`, (t) => {
	let r = process.env.INIT_CWD ? `${process.env.INIT_CWD}/${n.composer.path}` : n.composer.path;
	e.existsSync(r) || e.mkdirSync(r, { recursive: !0 });
	let i = e.createWriteStream(`${r}/${n.composer.name}`);
	t.pipe(i);
}).on("error", (e) => {
	throw e;
});
