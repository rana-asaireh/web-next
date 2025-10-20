'use client';

import {Flex, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import ExportableFieldsList from '@settings/_lib/components/exportable-fields/exportable-fields-list';
import {FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useExportableFields} from '@settings/_lib/hooks/use-exportable-fields';

const JobPostExportableFieldsPage = (): ReactNode => {
	const t = useTranslations('exportable_fields');
	const methods = useZodForm({inputSchema: []});
	const {includedList, excludedList, isLoadingFields} = useExportableFields({
		type: 'job-post'
	});

	return (
		<Stack>
			<Title order={5}>{t('job_post_exportable_fields')}</Title>
			<FormProvider {...methods}>
				<Flex justify="space-between">
					<ExportableFieldsList
						title={t('exportable_fields')}
						fields={includedList}
						isLoadingFields={isLoadingFields}
					/>
					<ExportableFieldsList
						title={t('excluded_fields')}
						fields={excludedList}
						isLoadingFields={isLoadingFields}
					/>
				</Flex>
			</FormProvider>
		</Stack>
	);
};

export default JobPostExportableFieldsPage;
