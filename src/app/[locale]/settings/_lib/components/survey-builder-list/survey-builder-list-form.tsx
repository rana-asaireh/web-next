'use client';

import React from 'react';
import {Flex, Stack} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {ISurveyBuilderListFormProps} from '@settings/_lib/models/survey-builder.interface';
import {SETTINGS_SURVEY_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.survey-builder.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SurveyBuilderListBasicDetailsSection} from './survey-builder-list-basic-details-section';
import SurveyBuilderListSelectedCategories from './survey-builder-list-selected-categories';
import {useSurveyBuilderListForm} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-form';
import SurveyBuilderListMarkingCriteria from './survey-builder-list-marking-criteria';
import SurveyBuilderListRecommendationOptions from './survey-builder-list-recommendation-options';
import SurveyBuilderListPreviewButton from './survey-builder-list-preview-button';
import {handleFormErrors} from '@bloovo/web-core/error';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbButton} from '@bloovo/web-core/ui';

const SurveyBuilderListForm: React.FC<ISurveyBuilderListFormProps> = ({surveyData, categories}): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const editMode = !!surveyData;

	const {
		form,
		isSubmitting,
		categorySelectionSchema,
		onSubmit,
		addCategory,
		onCategoryChange,
		categoriesFields,
		removeCategory
	} = useSurveyBuilderListForm({surveyData, categories});

	return (
		<FormProvider {...form}>
			<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack>
					<SurveyBuilderListBasicDetailsSection
						categorySelectionSchema={categorySelectionSchema}
						addCategory={addCategory}
						onCategoryChange={onCategoryChange}
					/>
					<SurveyBuilderListSelectedCategories
						categoriesFields={categoriesFields}
						removeCategory={removeCategory}
					/>
					<SurveyBuilderListMarkingCriteria />
					<SurveyBuilderListRecommendationOptions />
					<Flex mt="md" direction={{base: 'column', md: 'row'}} justify="flex-end" gap="sm">
						<KbProtected
							{...(editMode
								? SETTINGS_SURVEY_BUILDER_PERMISSIONS.canUpdateSurveyBuilderList()
								: SETTINGS_SURVEY_BUILDER_PERMISSIONS.canCreateSurveyBuilderList())}
						>
							<KbFormButtonWrapper>
								<KbButton
									schema={{
										label: editMode ? t('update_survey') : t('create_survey'),
										type: 'submit',
										loading: isSubmitting
									}}
								/>
							</KbFormButtonWrapper>
						</KbProtected>
						<SurveyBuilderListPreviewButton isSubmitting={isSubmitting} />
					</Flex>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default SurveyBuilderListForm;
