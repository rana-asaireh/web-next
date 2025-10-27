'use client';

import {Alert, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconExclamationCircle} from '@tabler/icons-react';

const AuditLogWarning: React.FC = () => {
	const t = useTranslations('audit_log');

	return (
		<Alert
			mt="xs"
			color="warning"
			bg="warning.0"
			bd="1px solid warning.1"
			icon={
				<IconExclamationCircle
					color="var(--mantine-color-warning-5)"
					size={20}
				/>
			}
			title={
				<Text fw={500} fz="md">
					{t('data_will_be_saved_for_one_year')}
				</Text>
			}
			p={10}
		/>
	);
};

export default AuditLogWarning;
