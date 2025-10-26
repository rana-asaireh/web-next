'use client';

import {useEffect, useState} from 'react';
import {
	IAuditLog,
	ILogChangeItem
} from '@settings/_lib/models/audit-log.interface';
import {buildAuditLogChangeItems} from '@settings/_lib/utils/audit-log-changes-helpers';
import {useLocale} from 'next-intl';

/**
 * Derives and memoizes formatted change items for a given audit log to be displayed in a modal.
 *
 * @param auditLog - The selected audit log entry or null.
 * @returns An object containing the computed modelChanges list.
 */
export const useAuditLogChangesModal = ({
	auditLog,
	locale
}: {
	auditLog: IAuditLog | null;
	locale: string;
}): {modelChanges: ILogChangeItem[]} => {
	const [modelChanges, setModelChanges] = useState<ILogChangeItem[]>([]);
	const locale = useLocale();
	useEffect(() => {
		if (auditLog?.changes) {
			const formatted = buildAuditLogChangeItems(
				auditLog.changes,
				locale.toUpperCase() as 'EN' | 'AR'
			);
			setModelChanges(formatted);
		} else {
			setModelChanges([]);
		}
	}, [auditLog]);

	return {modelChanges};
};
