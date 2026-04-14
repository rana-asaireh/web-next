'use client';

import {ReactNode} from 'react';
import {Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import InputBuilderForm from '@settings/_lib/components/input-builder/input-builder-form';
import {getInputBuilderSchemaFormFaceToFaceInterview} from '@settings/_lib/utils/face-to-face-interview.schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useFaceToFaceInterviewForm} from '@settings/_lib/hooks/face-to-face-interview/use-face-to-face-interview-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS} from '@settings/_lib/permissions/settings.face-to-face-interview.permissions';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	getDropdownValuesSchema,
	getInputBuilderSchemasThatNeedValidations,
	getInputBuilderTranslatedLabelInputSchema,
	getMinimumAgeSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {KbFormButtonWrapper} from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbButton} from '@bloovo/web-core/ui';

const FaceToFaceInterviewForm = ({faceToFaceFieldData}: {faceToFaceFieldData?: IInputBuilderData}): ReactNode => {
	const tInputBuilder = useTranslations('input_builder');
	const {languages} = useLanguages();

	const getLanguagesValidationSchema = () => {
		const schemas = languages.map(({abbreviation, is_default}) =>
			getInputBuilderTranslatedLabelInputSchema({
				name: `translations.${abbreviation}.label`,
				label: 'label',
				required: is_default
			})
		);

		return schemas;
	};
	// Initialize form with validation schema
	const inputSchema = getInputBuilderSchemasThatNeedValidations({
		t: tInputBuilder,
		schemas: [
			getMinimumAgeSchema({t: tInputBuilder}),
			getDropdownValuesSchema({t: tInputBuilder}),
			...getLanguagesValidationSchema()
		]
	});

	const methods = useZodForm<IInputBuilderData>({
		inputSchema,
		shouldUnregister: true,
		defaultValues: faceToFaceFieldData || {
			type: InputBuilderTypes.TEXT_INPUT,
			validations: {exists: true}
		}
	});

	const {isLoading, isUpdateMode, submitLabel, onSubmit} = useFaceToFaceInterviewForm({faceToFaceFieldData});

	const inputBuilderSchema = getInputBuilderSchemaFormFaceToFaceInterview({
		t: tInputBuilder
	});

	const permissionToCheck = isUpdateMode
		? INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS.canViewFaceToFaceInterviewUpdate()
		: INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS.canViewFaceToFaceInterviewCreate();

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
								<KbButton schema={{label: submitLabel, type: 'submit', loading: isLoading}} />
							</KbFormButtonWrapper>
						</Flex>
					</KbProtected>
				</Stack>
			</form>
		</FormProvider>
	);
};
export default FaceToFaceInterviewForm;
