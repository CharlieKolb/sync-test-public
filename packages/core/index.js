export function runWorkflow(steps, input) {
	return steps.reduce((value, step) => step(value), input);
}

export const identity = (value) => value;
