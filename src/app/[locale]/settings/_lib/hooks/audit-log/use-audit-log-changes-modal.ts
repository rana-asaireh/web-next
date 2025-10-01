'use client';

import {useEffect, useState} from 'react';
import {
	IAuditLog,
	ILogChangeItem
} from '@settings/_lib/models/audit-log.interface';
import {formatDate} from '@bloovo/web-core/utils';

export const useAuditLogChangesModal = ({
	auditLog
}: {
	auditLog: IAuditLog | null;
}): {modelChanges: ILogChangeItem[]} => {
	const [modelChanges, setModelChanges] = useState<ILogChangeItem[]>([]);

	useEffect(() => {
		if (auditLog?.changes) {
			const formatted = buildModelChanges(auditLog.changes);
			setModelChanges(formatted);
		} else {
			setModelChanges([]);
		}
	}, [auditLog]);

	return {modelChanges};
};

type IChangeMaps = {
	before: {[key: string]: string | Date | boolean | number | undefined};
	after: {[key: string]: string | Date | boolean | number | undefined};
};

function buildModelChanges(changes: IChangeMaps): ILogChangeItem[] {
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

		const isEmpty = (val: unknown) =>
			val === undefined || val === null || val === '';

		if (isEmpty(beforeVal) && isEmpty(afterVal)) {
			return;
		} else if (isEmpty(beforeVal) && !isEmpty(afterVal)) {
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
		} else if (isEmpty(afterVal) && !isEmpty(beforeVal)) {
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

function formatDateValue(
	data: string | number | boolean | Date | undefined | null
): string | number | boolean | Date | undefined | null {
	if (
		typeof data === 'string' &&
		/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(data)
	) {
		return formatDate({
			dateString: new Date(data),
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

function pushChange(change: ILogChangeItem, changesArray: ILogChangeItem[]) {
	const sanitizedKey = change.key.replace(/_[0-9]+/g, '');
	changesArray.push({...change, key: sanitizedKey});
}
