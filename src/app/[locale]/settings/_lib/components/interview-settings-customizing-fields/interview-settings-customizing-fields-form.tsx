'use client';

import {ReactNode} from 'react';
import {Box, Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {KbButton} from '@bloovo/web-core/ui';
import InputBuilderForm from '@settings/_lib/components/input-builder/input-builder-form';
import {getInputBuilderSchemaFormInterviewSettingsCustomizingFields} from '@settings/_lib/utils/interview-settings-customizing-fields.schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useInterviewCustomizingFieldsForm} from '@settings/_lib/hooks/interview-settings-customizing-fields/use-interview-customizing-fields-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.interview-extra-fields.permissions';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	getInputBuilderSchemasThatNeedValidations,
	getInputBuilderTranslatedLabelInputSchema,
	getMinimumAgeSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';

const InterviewSettingsCustomizingFieldsForm = ({
	customiziedFieldData
}: {
	customiziedFieldData?: IInputBuilderData;
}): ReactNode => {
	const tInputBuilder = useTranslations('input_builder');
	const {defaultLanguage} = useLanguages();
	// Initialize form with validation schema
	const inputSchema = getInputBuilderSchemasThatNeedValidations({
		t: tInputBuilder,
		schemas: [
			getMinimumAgeSchema({t: tInputBuilder}),
			getInputBuilderTranslatedLabelInputSchema({
				name: `translations.${defaultLanguage?.abbreviation}.label`,
				label: 'label',
				required: true
			})
		]
	});

	const methods = useZodForm<IInputBuilderData>({
		inputSchema,
		shouldUnregister: true,
		defaultValues: customiziedFieldData || {
			type: InputBuilderTypes.TEXT_INPUT,
			validations: {exists: true}
		}
	});

	const {isLoading, isUpdateMode, submitLabel, onSubmit} =
		useInterviewCustomizingFieldsForm({customiziedFieldData});

	const inputBuilderSchema =
		getInputBuilderSchemaFormInterviewSettingsCustomizingFields({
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
						<InputBuilderForm
							inputBuilderSchema={inputBuilderSchema}
						/>
					</KbListPrimaryCard>
					<KbProtected {...permissionToCheck}>
						<Flex justify="flex-end">
							<Box w={{xs: '100%', md: '20%'}}>
								<KbButton
									schema={{
										label: submitLabel,
										type: 'submit',
										loading: isLoading
									}}
								/>
							</Box>
						</Flex>
					</KbProtected>
				</Stack>
			</form>
		</FormProvider>
	);
};
export default InterviewSettingsCustomizingFieldsForm;
