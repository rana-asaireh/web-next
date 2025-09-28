'use client';

import {Alert, useMantineTheme} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconExclamationCircle} from '@tabler/icons-react';
import styles from './styles/audit-log-warning.module.css';

const AuditLogWarning: React.FC = () => {
	const theme = useMantineTheme();
	const t = useTranslations('audit_log');

	return (
		<Alert
			color={theme.colors.warning[5]}
			icon={
				<IconExclamationCircle
					color={theme.colors.warning[5]}
					size={20}
				/>
			}
			title={t('data_will_be_saved_for_one_year')}
			classNames={{
				root: styles.alertRoot,
				title: styles.mantineAlertTitle
			}}
		/>
	);
};

export default AuditLogWarning;
