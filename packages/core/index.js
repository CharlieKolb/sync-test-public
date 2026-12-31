export function runWorkflow(steps, input) {
	if (!Array.isArray(steps)) throw new TypeError('steps must be an array');
	return steps.reduce((value, step) => step(value), input);
}

export const identity = (value) => structuredClone(value);
