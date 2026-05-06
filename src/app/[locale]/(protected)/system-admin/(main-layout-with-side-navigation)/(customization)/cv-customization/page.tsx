'use client';

import {Flex, Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import {KbButton} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import ExportableFieldsList from '@settings/_lib/components/exportable-fields/exportable-fields-list';
import ExportableFieldsListActions from '@settings/_lib/components/exportable-fields/exportable-fields-list-actions';
import {useExportableFieldsListActions} from '@settings/_lib/hooks/exportable-fields/use-exportable-fields-list-actions';
import {useCustomization} from '@system-admin/_lib/hooks/customization/use-customization';
import {FIELD_CUSTOMIZATION_TYPES} from '@system-admin/_lib/constants/constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import {useCurrentUserContext} from '@providers/current-user-provider';

const CvCustomizationWrapperPage = (): ReactNode => {
	const t = useTranslations('customization');
	const methods = useZodForm({inputSchema: []});
	const {userFullData: user} = useCurrentUserContext();

	const {includedList, excludedList, isLoadingFields, setIncludedList, setExcludedList, updateCustomization} =
		useCustomization({t, type: FIELD_CUSTOMIZATION_TYPES.CV});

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
				<Grid.Col span={{sm: 6}}>
					<ExportableFieldsList
						title={t('required_fields')}
						fields={includedList}
						isLoadingFields={isLoadingFields}
					/>
				</Grid.Col>
				<Grid.Col span={{sm: 1}} h={{sm: '80vh'}}>
					<ExportableFieldsListActions
						onExcludeAll={excludeAll}
						onExcludeSelected={excludeSelected}
						onIncludeSelected={includeSelected}
						onIncludeAll={includeAll}
						isStacked={true}
						disabledExcludeSelected={!hasSelectedIncluded}
						disabledIncludeSelected={!hasSelectedExcluded}
					/>
				</Grid.Col>
				<Grid.Col span={{sm: 5}}>
					<ExportableFieldsList
						title={t('optional_fields')}
						fields={excludedList}
						isLoadingFields={isLoadingFields}
					/>
				</Grid.Col>
			</Grid>
			<Flex mt="lg" justify="flex-end">
				<KbProtected {...SYSTEM_ADMIN_PERMISSIONS.canUpdateCvCustomizationPage({user: user as IUserFullData})}>
					<KbButton
						schema={{
							fullWidth: false,
							label: t('update_changes'),
							loading: methods.formState.isSubmitting
						}}
						onClick={methods.handleSubmit(updateCustomization)}
					/>
				</KbProtected>
			</Flex>
		</FormProvider>
	);
};

export default CvCustomizationWrapperPage;
