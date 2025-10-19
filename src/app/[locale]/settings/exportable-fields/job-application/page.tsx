import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';

const JobApplicationExportableFieldsPage = (): ReactNode => {
	const t = useTranslations('exportable_fields');

	return (
		<Stack>
			<Title order={5}>{t('job_application_exportable_fields')}</Title>
		</Stack>
	);
};

export default JobApplicationExportableFieldsPage;
