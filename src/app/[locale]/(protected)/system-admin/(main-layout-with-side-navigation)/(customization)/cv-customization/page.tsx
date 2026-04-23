'use client';

import {Flex, Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import {KbButton} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import ExportableFieldsList from '@settings/_lib/components/exportable-fields/exportable-fields-list';
import ExportableFieldsListActions from '@settings/_lib/components/exportable-fields/exportable-fields-list-actions';
import {useExportableFieldsListActions} from '@settings/_lib/hooks/exportable-fields/use-exportable-fields-list-actions';
import {useCvCustomization} from '@system-admin/_lib/hooks/customization/use-cv-customization';
import {USER_TYPE} from '@users/_lib/models/user.enum';

const CvCustomizationWrapperPage = (): ReactNode => {
	const t = useTranslations('customization');
	const methods = useZodForm({inputSchema: []});

	const {
		includedList,
		excludedList,
		isLoadingFields,
		isSavingChanges,
		setIncludedList,
		setExcludedList,
		updateCvCustomization
	} = useCvCustomization({t});

	const {excludeAll, excludeSelected, includeSelected, includeAll, hasSelectedIncluded, hasSelectedExcluded} =
		useExportableFieldsListActions({
			includedList,
			excludedList,
			control: methods.control,
			setIncludedList,
			setExcludedList,
			setValue: methods.setValue
		});

	return (
		<FormProvider {...methods}>
			<Grid>
				<GridCol span={{sm: 6}}>
					<ExportableFieldsList
						title={t('required_fields')}
						fields={includedList}
						isLoadingFields={isLoadingFields}
					/>
				</GridCol>
				<GridCol span={{sm: 1}} h={{sm: '80vh'}}>
					<ExportableFieldsListActions
						onExcludeAll={excludeAll}
						onExcludeSelected={excludeSelected}
						onIncludeSelected={includeSelected}
						onIncludeAll={includeAll}
						isStacked={true}
						disabledExcludeSelected={!hasSelectedIncluded}
						disabledIncludeSelected={!hasSelectedExcluded}
					/>
				</GridCol>
				<GridCol span={{sm: 5}}>
					<ExportableFieldsList
						title={t('optional_fields')}
						fields={excludedList}
						isLoadingFields={isLoadingFields}
					/>
				</GridCol>
			</Grid>
			<Flex mt="lg" justify="flex-end">
				<KbProtected allowedUserTypes={[USER_TYPE.SYSTEM]}>
					<KbButton
						schema={{
							fullWidth: false,
							label: t('update_changes'),
							loading: isSavingChanges
						}}
						onClick={updateCvCustomization}
					/>
				</KbProtected>
			</Flex>
		</FormProvider>
	);
};

export default CvCustomizationWrapperPage;
