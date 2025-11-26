'use client';

import React from 'react';
import {IAuditLogChangesBodyProps} from '@settings/_lib/models/audit-log.interface';
import AuditLogChangesModalContent from './audit-log-changes-modal-content';
import AuditLogChangesSkeleton from './audit-log-changes-skeleton';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';

const AuditLogChangesModalBody: React.FC<IAuditLogChangesBodyProps> = ({
	isLoading,
	modelChanges
}) => {
	if (isLoading) {
		return <AuditLogChangesSkeleton />;
	}

	if (modelChanges?.length > 0) {
		return <AuditLogChangesModalContent modelChanges={modelChanges} />;
	}

	return <KbNoResultWrapper />;
};

export default AuditLogChangesModalBody;
