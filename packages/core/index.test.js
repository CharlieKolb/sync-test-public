import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runWorkflow } from './index.js';

test('runs the steps in order', () => {
	assert.equal(runWorkflow([(x) => x + 1, (x) => x * 2], 1), 4);
});
