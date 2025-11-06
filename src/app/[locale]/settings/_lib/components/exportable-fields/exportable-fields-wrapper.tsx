'use client';

import {Flex, Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import ExportableFieldsList from '@settings/_lib/components/exportable-fields/exportable-fields-list';
import {FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useExportableFields} from '@settings/_lib/hooks/exportable-fields/use-exportable-fields';
import {KbButton} from '@bloovo/web-core/ui';
import ExportableFieldsListActions from '@settings/_lib/components/exportable-fields/exportable-fields-list-actions';
import {useExportableFieldsListActions} from '@settings/_lib/hooks/exportable-fields/use-exportable-fields-list-actions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_EXPORTABLE_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.exportable-fields.permissions';

const ExportableFieldsWrapper = ({type}: {type: string}): ReactNode => {
	const t = useTranslations('exportable_fields');
	const methods = useZodForm({inputSchema: []});

	const {
		includedList,
		excludedList,
		isLoadingFields,
		isSavingChanges,
		setIncludedList,
		setExcludedList,
		handleReorder,
		updateExportableFields
	} = useExportableFields({type, t});

	const {
		excludeAll,
		excludeSelected,
		includeSelected,
		includeAll,
		hasSelectedIncluded,
		hasSelectedExcluded
	} = useExportableFieldsListActions({
		includedList,
		excludedList,
		control: methods.control,
		setIncludedList,
		setExcludedList,
		setValue: methods.setValue
	});

	const handleSave = async () => {
		await updateExportableFields();
	};

	return (
		<FormProvider {...methods}>
			<Grid>
				<GridCol span={{sm: 6}}>
					<ExportableFieldsList
						title={t('exportable_fields')}
						fields={includedList}
						isLoadingFields={isLoadingFields}
						withActions={true}
						setFields={setIncludedList}
						onReorder={(list) => handleReorder(list, true)}
					/>
				</GridCol>
				<GridCol span={{sm: 1}} h={{sm: '80vh'}}>
					<ExportableFieldsListActions
						onExcludeAll={excludeAll}
						onExcludeSelected={excludeSelected}
						onIncludeSelected={includeSelected}
						onIncludeAll={includeAll}
						disabledExcludeSelected={!hasSelectedIncluded}
						disabledIncludeSelected={!hasSelectedExcluded}
					/>
				</GridCol>
				<GridCol span={{sm: 5}}>
					<ExportableFieldsList
						title={t('excluded_fields')}
						fields={excludedList}
						isLoadingFields={isLoadingFields}
						setFields={setExcludedList}
					/>
				</GridCol>
			</Grid>

			<Flex mt="lg" justify="flex-end">
				<KbProtected
					requiredPermissions={
						SETTINGS_EXPORTABLE_FIELDS_PERMISSIONS.canUpdateExportableFieldsSettings()
							.requiredPermissions
					}
				>
					<KbButton
						schema={{
							fullWidth: false,
							label: t('update_changes'),
							loading: isSavingChanges
						}}
						onClick={handleSave}
					/>
				</KbProtected>
			</Flex>
		</FormProvider>
	);
};

export default ExportableFieldsWrapper;
