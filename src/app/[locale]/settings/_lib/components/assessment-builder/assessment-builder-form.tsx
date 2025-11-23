'use client';

import {Flex, Grid} from '@mantine/core';
import React from 'react';
import AssessmentBuilderNameInputSection from '@settings/_lib/components/assessment-builder/assessment-builder-name-input-section';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import AssessmentBuilderQuestionsSection from './assessment-builder-questions-section';
import {
	IAssessment,
	IAssessmentFormData,
	IAssessmentFormPayload
} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import {useAssessmentBuilderForm} from '@settings/_lib/hooks/assessment-builder/use-assessment-builder-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.assessment-builder.permissions';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {ASSESSMENT_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import KbSubmitFormButton from '@core-adapter/_lib/components/kb-submit-form-button/kb-submit-form-button';

const AssessmentBuilderForm: React.FC<{assessmentData?: IAssessment}> = ({
	assessmentData
}) => {
	const isEditMode = !!assessmentData?._id;
	const t = useTranslations('assessment_builder');

	const {
		questionsFields,
		isLoading,
		addNewQuestion,
		removeForm,
		handleSubmit,
		methods
	} = useAssessmentBuilderForm({
		assessmentData
	});

	const onSubmit = async (data: IAssessmentFormData) => {
		await handleSubmit({formValues: {...data} as IAssessmentFormPayload});
	};

	const submitLabel = isEditMode
		? t('update_assessment')
		: t('create_new_assessment');

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Grid>
					<Grid.Col hiddenFrom="md" span={12}>
						<KbBackWithTitle
							withBack
							withLocale
							title=""
							route={ASSESSMENT_BUILDER_ROUTES.LIST}
						/>
					</Grid.Col>
					<Grid.Col
						span={{base: 12, md: 4}}
						pos={{base: 'inherit', md: 'sticky'}}
						top="var(--app-shell-header-height)"
						h={{
							base: 'auto',
							md: 'calc(100dvh - var(--app-shell-header-height) * 2 -  var(--app-shell-header-offset)* 2)'
						}}
					>
						<AssessmentBuilderNameInputSection
							editMode={isEditMode}
						/>
					</Grid.Col>
					<Grid.Col span={{base: 12, md: 8}}>
						<AssessmentBuilderQuestionsSection
							questionsFields={questionsFields}
							addNewQuestion={addNewQuestion}
							removeForm={removeForm}
							control={methods.control}
						/>
						<Flex mt="md" justify="flex-end">
							<KbProtected
								{...(isEditMode
									? SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS.canUpdateAssessmentBuilder()
									: SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS.canCreateAssessmentBuilder())}
							>
								<KbSubmitFormButton
									buttonSchema={{
										label: submitLabel,
										type: 'submit',
										loading: isLoading
									}}
								/>
							</KbProtected>
						</Flex>
					</Grid.Col>
				</Grid>
			</form>
		</FormProvider>
	);
};

export default AssessmentBuilderForm;
