'use client';

import React from 'react';
import {Box, Flex, Stack} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {IEvaluationFormListFormProps} from '@settings/_lib/models/evaluation-form.interface';
import {SETTINGS_EVALUATION_FORM_PERMISSIONS} from '@settings/_lib/permissions/settings.evaluation-form.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {EvaluationFormListBasicDetailsSection} from './evaluation-form-list-basic-details-section';
import EvaluationFormListSelectedCategories from './evaluation-form-list-selected-categories';
import {useEvaluationFormListForm} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-list-form';
import EvaluationFormListMarkingCriteria from './evaluation-form-list-marking-criteria';
import EvaluationFormListRecommendationOptions from './evaluation-form-list-recommendation-options';
import EvaluationFormListPreviewButton from './evaluation-form-list-preview-button';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbButton} from '@bloovo/web-core/ui';

const EvaluationFormListForm: React.FC<IEvaluationFormListFormProps> = ({
	evaluationFormData,
	categories
}): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const editMode = !!evaluationFormData;

	const {
		form,
		isSubmitting,
		categorySelectionSchema,
		categoriesFields,
		onSubmit,
		addCategory,
		onCategoryChange,
		removeCategory,
		moveCategoryUp,
		moveCategoryDown
	} = useEvaluationFormListForm({evaluationFormData, categories});

	return (
		<FormProvider {...form}>
			<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack>
					<EvaluationFormListBasicDetailsSection
						categorySelectionSchema={categorySelectionSchema}
						addCategory={addCategory}
						onCategoryChange={onCategoryChange}
					/>
					<EvaluationFormListSelectedCategories
						categoriesFields={categoriesFields}
						removeCategory={removeCategory}
						moveCategoryUp={moveCategoryUp}
						moveCategoryDown={moveCategoryDown}
					/>
					<EvaluationFormListMarkingCriteria />
					<EvaluationFormListRecommendationOptions />
					<Flex mt="md" direction={{base: 'column', md: 'row'}} justify="flex-end" gap="sm">
						<EvaluationFormListPreviewButton isSubmitting={isSubmitting} />
						<KbProtected
							{...(editMode
								? SETTINGS_EVALUATION_FORM_PERMISSIONS.canUpdateEvaluationFormList()
								: SETTINGS_EVALUATION_FORM_PERMISSIONS.canCreateEvaluationFormList())}
						>
							<Box w={{base: '100%', md: 'fit-content'}}>
								<KbButton
									schema={{
										label: editMode ? t('update_evaluation_form') : t('create_new_evaluation_form'),
										type: 'submit',
										loading: isSubmitting
									}}
								/>
							</Box>
						</KbProtected>
					</Flex>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default EvaluationFormListForm;
