'use client';

import {ReactNode} from 'react';
import {Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import InputBuilderForm from '@settings/_lib/components/input-builder/input-builder-form';
import {getInputBuilderSchemaFormJobPostExtraFields} from '@settings/_lib/utils/job-post-extra-fields/job-post-extra-fields.schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useJobPostExtraFieldsForm} from '@settings/_lib/hooks/job-post-extra-fields/use-job-post-extra-fields-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {JOB_POST_EXTRA_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.job-post-extra-fields.permissions';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	getDropdownValuesSchema,
	getInputBuilderSchemasThatNeedValidations,
	getMinimumAgeSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {KbButton} from '@bloovo/web-core/ui';
import {KbFormButtonWrapper} from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';

const JobPostExtraFieldsForm = ({extraFieldData}: {extraFieldData?: IInputBuilderData}): ReactNode => {
	const tInputBuilder = useTranslations('input_builder');

	// Initialize form with validation schema
	const inputSchema = getInputBuilderSchemasThatNeedValidations({
		t: tInputBuilder,
		schemas: [getMinimumAgeSchema({t: tInputBuilder}), getDropdownValuesSchema({t: tInputBuilder})]
	});

	const methods = useZodForm<IInputBuilderData>({
		inputSchema,
		shouldUnregister: true,
		defaultValues: extraFieldData || {type: InputBuilderTypes.TEXT_INPUT}
	});

	const {isLoading, isUpdateMode, submitLabel, onSubmit} = useJobPostExtraFieldsForm({extraFieldData});

	const inputBuilderSchema = getInputBuilderSchemaFormJobPostExtraFields({
		t: tInputBuilder
	});

	const permissionToCheck = isUpdateMode
		? JOB_POST_EXTRA_FIELDS_PERMISSIONS.canViewJobPostExtraFieldsUpdate()
		: JOB_POST_EXTRA_FIELDS_PERMISSIONS.canViewJobPostExtraFieldsCreate();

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
export default JobPostExtraFieldsForm;
