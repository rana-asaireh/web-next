/**
 * used to extract value from nested object using path.
 * example:
 * const c = {
 *     x : {
 *         v: {id: '1222'}
 *     }
 * }
 *
 * getValueByPath(c, 'x.v.id')// '1222'
 *
 * @param {object} - Object with keys and values.
 * @param {path}  - path of the value you want to get
 * @returns { unknown}  - return value of the path you want.
 */

export function getTargetedPropertyValue({
	object,
	path
}: {
	object: Record<string, unknown> | Record<string, unknown>[]; // Support array of objects as well
	path: string;
}): unknown {
	const keys = path.split('.');

	function getValue(obj: unknown, keys: string[]): unknown {
		let currentValue: unknown = obj;

		for (const key of keys) {
			if (Array.isArray(currentValue)) {
				// If the current value is an array, we expect a single index to be present in the keys
				const index = parseInt(key, 10);
				if (!isNaN(index) && index < currentValue.length) {
					currentValue = currentValue[index];
				} else {
					return undefined; // Index is out of bounds
				}
			} else {
				if (currentValue === undefined || currentValue === null) {
					return undefined;
				}
				currentValue = (currentValue as Record<string, unknown>)[key];
			}
		}

		return currentValue;
	}

	return getValue(object, keys);
}
