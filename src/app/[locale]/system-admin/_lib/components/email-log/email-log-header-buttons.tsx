'use client';

import React from 'react';
import {Box} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import {useEmailLogExport} from '@system-admin/_lib/hooks/email-log/use-email-log-export';
import {getEmailLogExportToExcelButtonSchema} from '@system-admin/_lib/utils/email-log-schema';

export const EmailLogHeaderButtons = ({isExportEnabled}: {isExportEnabled: boolean}): React.ReactNode => {
	const t = useTranslations('email_log');
	const {userFullData} = useCurrentUserContext();
	const {isLoadingExport, exportToExcel} = useEmailLogExport();

	if (!isExportEnabled || !userFullData) return;

	return (
		<KbProtected {...SYSTEM_ADMIN_PERMISSIONS.canExportEmailLogToExcel({user: userFullData})}>
			<Box flex={1} w={{base: '100%', md: 'auto'}}>
				<KbButton
					schema={{
						...getEmailLogExportToExcelButtonSchema({t}),
						loading: isLoadingExport,
						disabled: isLoadingExport,
						variant: 'light',
						radius: 'md',
						fullWidth: false
					}}
					onClick={exportToExcel}
				/>
			</Box>
		</KbProtected>
	);
};
