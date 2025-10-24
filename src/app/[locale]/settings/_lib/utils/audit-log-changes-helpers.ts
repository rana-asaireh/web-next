import {
	formatDate,
	isNullable,
	isValidDateString
} from '@bloovo/web-core/utils';
import {ILogChangeItem} from '@settings/_lib/models/audit-log.interface';

import {
	IChangeMaps,
	ChangeMode,
	BeforeAfter
} from '@settings/_lib/models/audit-log.interface';

const getChangeMode = (
	beforeVal: BeforeAfter,
	afterVal: BeforeAfter
): ChangeMode => {
	const beforeIsNullish = isNullable({value: beforeVal});
	const afterIsNullish = isNullable({value: afterVal});

	if (beforeIsNullish && afterIsNullish) return 'skip';
	if (beforeIsNullish && !afterIsNullish) return 'added';
	if (!beforeIsNullish && afterIsNullish) return 'removed';

	return beforeVal !== afterVal ? 'modified' : 'skip';
};

export const buildModelChanges = (changes: IChangeMaps): ILogChangeItem[] => {
	const before = changes.before ?? {};
	const after = changes.after ?? {};
	const formattedChanges: ILogChangeItem[] = [];

	const keys = new Set([...Object.keys(before), ...Object.keys(after)]);

	for (const key of keys) {
		const indexes = key.match(/_[0-9]+/g)?.map((v) => v.replace('_', ''));
		const beforeVal = before[key];
		const afterVal = after[key];

		const mode = getChangeMode(beforeVal, afterVal);
		if (mode === 'skip') continue;

		formattedChanges.push({
			mode,
			key: key.replace(/_[0-9]+/g, ''),
			before: formatDateValue(beforeVal),
			after: formatDateValue(afterVal),
			indexes
		});
	}

	return formattedChanges;
};

export const formatDateValue = (data: BeforeAfter): BeforeAfter => {
	if (typeof data === 'string' && isValidDateString({dateString: data})) {
		return formatDate({
			dateString: data,
			locale: 'en'
		});
	}
	if (data instanceof Date) {
		return formatDate({
			dateString: data,
			locale: 'en'
		});
	}

	return data;
};
