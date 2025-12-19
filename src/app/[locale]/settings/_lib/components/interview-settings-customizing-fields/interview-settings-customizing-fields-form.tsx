'use client';

import {ReactNode} from 'react';
import {Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import InputBuilderForm from '@settings/_lib/components/input-builder/input-builder-form';
import {getInputBuilderSchemaFormInterviewSettingsCustomizingFields} from '@settings/_lib/utils/interview-settings-customizing-fields.schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useInterviewCustomizingFieldsForm} from '@settings/_lib/hooks/interview-settings-customizing-fields/use-interview-customizing-fields-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.interview-extra-fields.permissions';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbButton} from '@bloovo/web-core/ui';

const InterviewSettingsCustomizingFieldsForm = ({
	customizedFieldData
}: {
	customizedFieldData?: IInputBuilderData;
}): ReactNode => {
	const tInputBuilder = useTranslations('input_builder');

	const {isLoading, isUpdateMode, submitLabel, onSubmit, methods} = useInterviewCustomizingFieldsForm({
		customizedFieldData
	});

	const inputBuilderSchema = getInputBuilderSchemaFormInterviewSettingsCustomizingFields({
		t: tInputBuilder
	});

	const permissionToCheck = isUpdateMode
		? INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS.canViewInterviewSettingsUpdateCustomizingField()
		: INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS.canViewInterviewSettingsCreateCustomizingField();

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack gap="md">
					<KbListPrimaryCard>
						<InputBuilderForm inputBuilderSchema={inputBuilderSchema} />
					</KbListPrimaryCard>
					<KbProtected {...permissionToCheck}>
						<Flex justify="flex-end">
							<KbFormButtonWrapper>
								<KbButton
									schema={{
										label: submitLabel,
										type: 'submit',
										loading: isLoading
									}}
								/>
							</KbFormButtonWrapper>
						</Flex>
					</KbProtected>
				</Stack>
			</form>
		</FormProvider>
	);
};
export default InterviewSettingsCustomizingFieldsForm;
