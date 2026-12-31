import { runWorkflow } from '../core/index.js';

export function greet(name) {
	return runWorkflow([(x) => x.trim(), (x) => `HELLO there, ${x}!`], name);
}

if (import.meta.main) console.log(greet(process.argv[2] ?? 'world'));
