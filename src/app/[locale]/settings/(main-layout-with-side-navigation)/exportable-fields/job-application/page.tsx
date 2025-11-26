import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import ExportableFieldsWrapper from '@settings/_lib/components/exportable-fields/exportable-fields-wrapper';

const JobApplicationExportableFieldsPage = (): ReactNode => {
	const t = useTranslations('exportable_fields');

	return (
		<Stack>
			<Title order={5} fw={500}>
				{t('job_application_exportable_fields')}
			</Title>
			<ExportableFieldsWrapper type="job-application" />
		</Stack>
	);
};

export default JobApplicationExportableFieldsPage;
