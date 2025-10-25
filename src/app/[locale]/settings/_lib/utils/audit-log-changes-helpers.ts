import {
	formatDateTime,
	isNullable,
	isValidDateString
} from '@bloovo/web-core/utils';
import {ILogChangeItem} from '@settings/_lib/models/audit-log.interface';

import {
	IAuditLogChangeMaps,
	AuditLogChangeMode,
	AuditLogFieldValue
} from '@settings/_lib/models/audit-log.interface';

/**
 * Removes numeric index suffixes (e.g., _0, _1) from a field key.
 * @param fieldKey - Key possibly containing numeric suffixes.
 * @returns Key without index suffixes.
 */
const sanitizeFieldKey = (fieldKey: string): string =>
	fieldKey.replace(/_[0-9]+/g, '');

/**
 * Extracts numeric index suffixes from a field key (e.g., `field_0_2` => ['0','2']).
 * @param fieldKey - Key possibly containing numeric suffixes.
 * @returns Array of numeric indices as strings, or undefined when none.
 */
const extractNumericSuffixes = (fieldKey: string): string[] | undefined =>
	fieldKey.match(/_[0-9]+/g)?.map((match) => match.slice(1));

/**
 * Determines the change mode for a before/after value pair.
 * - added: previously nullish, now has value
 * - removed: previously had value, now nullish
 * - modified: both present and different
 * - skip: both nullish or equal values
 *
 * @param previousValue - Before value.
 * @param nextValue - After value.
 * @returns AuditLogChangeMode classification.
 */
const determineChangeMode = (
	previousValue: AuditLogFieldValue,
	nextValue: AuditLogFieldValue
): AuditLogChangeMode => {
	const wasNullish = isNullable({value: previousValue});
	const isNowNullish = isNullable({value: nextValue});

	if (wasNullish && isNowNullish) return 'skip';
	if (wasNullish && !isNowNullish) return 'added';
	if (!wasNullish && isNowNullish) return 'removed';

	return previousValue !== nextValue ? 'modified' : 'skip';
};

/**
 * Builds a flat list of change items from before/after maps, normalizing keys and
 * date-like values for display, and capturing array index context when present.
 *
 * @param changeMap - before/after maps describing field-level changes.
 * @returns Array of normalized log change items.
 */
export const buildAuditLogChangeItems = (
	changeMap: IAuditLogChangeMaps,
	locale: string
): ILogChangeItem[] => {
	const previousState = changeMap.before ?? {};
	const nextState = changeMap.after ?? {};
	const changeItems: ILogChangeItem[] = [];

	const fieldKeys = new Set([
		...Object.keys(previousState),
		...Object.keys(nextState)
	]);

	for (const rawFieldKey of fieldKeys) {
		const indices = extractNumericSuffixes(rawFieldKey);
		const previousValue = previousState[rawFieldKey];
		const nextValue = nextState[rawFieldKey];

		const mode = determineChangeMode(previousValue, nextValue);
		if (mode === 'skip') continue;

		changeItems.push({
			mode,
			key: sanitizeFieldKey(rawFieldKey),
			before: normalizeDateLikeValue(previousValue, locale),
			after: normalizeDateLikeValue(nextValue, locale),
			indexes: indices
		});
	}

	return changeItems;
};

/**
 * Formats date-like inputs (Date or ISO string) to a readable date string; otherwise returns as-is.
 * @param value - Input value to normalize.
 * @returns Formatted date string or the original value.
 */
export const normalizeDateLikeValue = (
	value: AuditLogFieldValue,
	locale: string
): AuditLogFieldValue => {
	if (typeof value === 'string' && isValidDateString({dateString: value})) {
		const date = new Date(value);

		return formatDateTime({
			locale: locale.toUpperCase() as 'EN' | 'AR',
			date
		});
	}
	if (value instanceof Date) {
		return formatDateTime({
			locale: locale.toUpperCase() as 'EN' | 'AR',
			date: value
		});
	}

	return value;
};
