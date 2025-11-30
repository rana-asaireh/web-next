import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import React from 'react';
import {getSurveyBuilderNameSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {Grid, GridCol} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {SurveyBuilderListCategorySelection} from './survey-builder-list-category-selection';
import {ISurveyBuilderListBasicDetailsSectionProps} from '@settings/_lib/models/survey-builder-list.interface';

export const SurveyBuilderListBasicDetailsSection: React.FC<
	ISurveyBuilderListBasicDetailsSectionProps
> = ({isLoadingMainCategories, categorySelectionSchema, addCategory}) => {
	const t = useTranslations('survey_builder_list');
	const surveyNameSchema = getSurveyBuilderNameSchema({t});

	return (
		<KbListPrimaryCard>
			<Grid>
				<GridCol span={{base: 12, lg: 6}}>
					<KbInputsRenderer inputSchema={surveyNameSchema} />
				</GridCol>
				<GridCol span={12}>
					<SurveyBuilderListCategorySelection
						isLoadingMainCategories={isLoadingMainCategories}
						categorySelectionSchema={categorySelectionSchema}
						addCategory={addCategory}
					/>
				</GridCol>
			</Grid>
		</KbListPrimaryCard>
	);
};
