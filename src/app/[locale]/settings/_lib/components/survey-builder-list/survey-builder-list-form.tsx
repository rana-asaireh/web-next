'use client';

import React from 'react';
import {Flex, Stack} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {ISurveyBuilderListFormProps} from '@settings/_lib/models/survey-builder-list.interface';
import {SETTINGS_SURVEY_BUILDER_LIST_PERMISSIONS} from '@settings/_lib/permissions/settings.survey-builder-list.permissions';
import KbSubmitFormButton from '@core-adapter/_lib/components/kb-submit-form-button/kb-submit-form-button';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SurveyBuilderListBasicDetailsSection} from './survey-builder-list-basic-details-section';
import SurveyBuilderListSelectedCategories from './survey-builder-list-selected-categories';
import {useSurveyBuilderListForm} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-form';
import SurveyBuilderListMarkingCriteria from './survey-builder-list-marking-criteria';
import SurveyBuilderListRecommendationOptions from './survey-builder-list-recommendation-options';
import SurveyBuilderListPreviewButton from './survey-builder-list-preview-button';
import {handleFormErrors} from '@bloovo/web-core/error';

const SurveyBuilderListForm: React.FC<ISurveyBuilderListFormProps> = ({
	surveyData
}): React.ReactElement => {
	const t = useTranslations('survey_builder_list');
	const editMode = !!surveyData;

	const {
		form,
		formCategories,
		isLoadingMainCategories,
		isSubmitting,
		categorySelectionSchema,
		onSubmit,
		addCategory
	} = useSurveyBuilderListForm(surveyData);

	return (
		<FormProvider {...form}>
			<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack>
					<SurveyBuilderListBasicDetailsSection
						isLoadingMainCategories={isLoadingMainCategories}
						categorySelectionSchema={categorySelectionSchema}
						addCategory={addCategory}
					/>
					<SurveyBuilderListSelectedCategories
						formCategories={formCategories}
					/>
					<SurveyBuilderListMarkingCriteria />
					<SurveyBuilderListRecommendationOptions />
					<Flex
						mt="md"
						direction={{base: 'column', md: 'row'}}
						justify="flex-end"
						gap="sm"
					>
						<KbProtected
							{...(editMode
								? SETTINGS_SURVEY_BUILDER_LIST_PERMISSIONS.canUpdateSurveyBuilderList()
								: SETTINGS_SURVEY_BUILDER_LIST_PERMISSIONS.canCreateSurveyBuilderList())}
						>
							<KbSubmitFormButton
								buttonSchema={{
									label: editMode
										? t('update_survey')
										: t('create_survey'),
									type: 'submit',
									loading: isSubmitting
								}}
							/>
						</KbProtected>
						<SurveyBuilderListPreviewButton
							isSubmitting={isSubmitting}
						/>
					</Flex>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default SurveyBuilderListForm;
