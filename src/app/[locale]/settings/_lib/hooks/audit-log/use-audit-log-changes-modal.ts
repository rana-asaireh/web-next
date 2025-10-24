'use client';

import {useEffect, useState} from 'react';
import {
	IAuditLog,
	ILogChangeItem
} from '@settings/_lib/models/audit-log.interface';
import {buildModelChanges} from '@settings/_lib/utils/audit-log-changes-helpers';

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
