'use client';

import React from 'react';
import {Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';

const AuditLogNoChanges: React.FC = () => {
	const t = useTranslations('audit_log');

	return (
		<Stack gap="sm" align="center" py="xl">
			<Text c="dimmed">{t('no_changes_found')}</Text>
		</Stack>
	);
};

export default AuditLogNoChanges;
