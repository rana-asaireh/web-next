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
 * Remove "_0", "_1"  from a field key.
 @example
 * removeArrayIndices("approvers_0_name") // → "approvers_name"
  * @returns Key without index suffixes.
 */
const removeArrayIndices = (fieldKey: string): string =>
	fieldKey.replace(/_[0-9]+/g, '');

/**
 * Extracts numeric index suffixes from a field key (e.g., `field_0_2` => ['0','2']).
 * @param fieldKey - Key possibly containing numeric suffixes.
 * @returns Array of numeric indices as strings, or undefined when none.
 */
const extractArrayIndices = (fieldKey: string): string[] | undefined =>
	fieldKey.match(/_\d+/g)?.map((match) => match.slice(1));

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
const getChangeType = (
	previousValue: AuditLogFieldValue,
	nextValue: AuditLogFieldValue
): AuditLogChangeMode => {
	const wasEmpty = isNullable({value: previousValue});
	const isEmpty = isNullable({value: nextValue});

	if (wasEmpty && isEmpty) return 'skip';
	if (wasEmpty) return 'added';
	if (isEmpty) return 'removed';
	if (previousValue !== nextValue) return 'modified';

	return 'skip';
};

/**
 * Builds a flat list of change items from before/after maps, normalizing keys and
 * date-like values for display, and capturing array index context when present.
 *
 * @param changeMap - before/after maps describing field-level changes.
 * @param locale - The locale 'en' or 'ar'.
 * @returns Array of normalized log change items.
 */
export const getAuditLogChangesItems = (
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
		const indices = extractArrayIndices(rawFieldKey);
		const previousValue = previousState[rawFieldKey];
		const nextValue = nextState[rawFieldKey];

		const mode = getChangeType(previousValue, nextValue);
		if (mode === 'skip') continue;

		changeItems.push({
			mode,
			key: removeArrayIndices(rawFieldKey),
			before: formatValue(previousValue, locale),
			after: formatValue(nextValue, locale),
			indexes: indices
		});
	}

	return changeItems;
};

/**
 * Formats date-like inputs (Date or ISO string) to a readable date string; otherwise returns as-is.
 * @param value - Input value to normalize.
 * @param locale - The locale 'en' or 'ar'.
 * @returns Formatted date string or the original value.
 */
export const formatValue = (
	value: AuditLogFieldValue,
	locale: string
): AuditLogFieldValue => {
	if (
		(typeof value === 'string' && isValidDateString({dateString: value})) ||
		value instanceof Date
	) {
		return formatDateTime({
			locale: locale.toUpperCase() as 'EN' | 'AR',
			date: value instanceof Date ? value : new Date(value)
		});
	}

	return value;
};
