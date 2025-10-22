'use client';

import {Flex, Grid, GridCol, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import ExportableFieldsList from '@settings/_lib/components/exportable-fields/exportable-fields-list';
import {FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useExportableFields} from '@settings/_lib/hooks/use-exportable-fields';
import {KbButton} from '@bloovo/web-core/ui';

const JobPostExportableFieldsPage = (): ReactNode => {
	const t = useTranslations('exportable_fields');
	const methods = useZodForm({inputSchema: []});

	const {
		includedList,
		excludedList,
		isLoadingFields,
		setIncludedList,
		setExcludedList,
		handleReorder
	} = useExportableFields({type: 'job-post'});

	const handleSave = () => {
		alert(
			JSON.stringify({
				'Saving configuration...': {
					includedList,
					excludedList
				}
			})
		);
	};

	return (
		<Stack>
			<Title order={5}>{t('job_post_exportable_fields')}</Title>

			<FormProvider {...methods}>
				<Grid>
					<GridCol span={{md: 7}}>
						<ExportableFieldsList
							title={t('exportable_fields')}
							fields={includedList}
							isLoadingFields={isLoadingFields}
							withActions
							setFields={setIncludedList}
							onReorder={(list) => handleReorder(list, true)}
						/>
					</GridCol>

					<GridCol span={{md: 5}}>
						<ExportableFieldsList
							title={t('excluded_fields')}
							fields={excludedList}
							isLoadingFields={isLoadingFields}
							withActions={false}
							setFields={setExcludedList}
						/>
					</GridCol>
				</Grid>

				<Flex mt="lg" justify="flex-end">
					<KbButton
						schema={{fullWidth: false, label: t('update_changes')}}
						onClick={handleSave}
					/>
				</Flex>
			</FormProvider>
		</Stack>
	);
};

export default JobPostExportableFieldsPage;
