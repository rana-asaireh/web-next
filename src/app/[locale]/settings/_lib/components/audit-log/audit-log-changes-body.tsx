'use client';

import React from 'react';
import {IAuditLog, ILogChangeItem} from '../../models/audit-log.interface';
import AuditLogChangesContent from './audit-log-changes-content';
import AuditLogNoChanges from './audit-log-no-changes';
import AuditLogChangesSkeleton from './audit-log-changes-skeleton';

interface IAuditLogChangesBodyProps {
	isLoading: boolean;
	auditLog: IAuditLog | null;
	modelChanges: ILogChangeItem[];
}

const AuditLogChangesBody: React.FC<IAuditLogChangesBodyProps> = ({
	isLoading,
	auditLog,
	modelChanges
}) => {
	if (isLoading) {
		return <AuditLogChangesSkeleton />;
	}

	if (auditLog?.changes && modelChanges.length > 0) {
		return <AuditLogChangesContent modelChanges={modelChanges} />;
	}

	return <AuditLogNoChanges />;
};

export default AuditLogChangesBody;
