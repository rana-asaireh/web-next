import {
	formatDate,
	isNullable,
	isValidDateString
} from '@bloovo/web-core/utils';
import {ILogChangeItem} from '@settings/_lib/models/audit-log.interface';

type IChangeMaps = {
	before: {[key: string]: string | Date | boolean | number | undefined};
	after: {[key: string]: string | Date | boolean | number | undefined};
};

export function buildModelChanges(changes: IChangeMaps): ILogChangeItem[] {
	const before = changes.before ?? {};
	const after = changes.after ?? {};
	const formattedChanges: ILogChangeItem[] = [];
	const keys = new Set([...Object.keys(before), ...Object.keys(after)]);

	keys.forEach((key) => {
		const indexes = key
			.match(/_[0-9]+/g)
			?.map((val) => val.replace('_', ''));

		const beforeVal = before[key];
		const afterVal = after[key];

		if (isNullable({value: beforeVal}) && isNullable({value: afterVal})) {
			return;
		} else if (
			isNullable({value: beforeVal}) &&
			!isNullable({value: afterVal})
		) {
			pushChange(
				{
					mode: 'added',
					key,
					before: formatDateValue(beforeVal),
					after: formatDateValue(afterVal),
					indexes
				},
				formattedChanges
			);
		} else if (
			isNullable({value: afterVal}) &&
			!isNullable({value: beforeVal})
		) {
			pushChange(
				{
					mode: 'removed',
					key,
					before: formatDateValue(beforeVal),
					after: formatDateValue(afterVal),
					indexes
				},
				formattedChanges
			);
		} else if (beforeVal !== afterVal) {
			pushChange(
				{
					mode: 'modified',
					key,
					before: formatDateValue(beforeVal),
					after: formatDateValue(afterVal),
					indexes
				},
				formattedChanges
			);
		}
	});

	return formattedChanges;
}

export function formatDateValue(
	data: string | number | boolean | Date | undefined | null
): string | number | boolean | Date | undefined | null {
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
}

export function pushChange(
	change: ILogChangeItem,
	changesArray: ILogChangeItem[]
): void {
	const sanitizedKey = change.key.replace(/_[0-9]+/g, '');
	changesArray.push({...change, key: sanitizedKey});
}
