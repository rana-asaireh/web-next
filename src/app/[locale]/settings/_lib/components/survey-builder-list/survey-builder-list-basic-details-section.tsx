import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import React from 'react';
import {getSurveyBuilderBasicDetailsSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {Grid, GridCol} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {SurveyBuilderListCategorySelection} from './survey-builder-list-category-selection';
import {ISurveyBuilderListBasicDetailsSectionProps} from '@settings/_lib/models/survey-builder-list.interface';

export const SurveyBuilderListBasicDetailsSection: React.FC<
	ISurveyBuilderListBasicDetailsSectionProps
> = ({isLoadingMainCategories, addCategory, categorySelectionSchema}) => {
	const t = useTranslations('survey_builder_list');
	const inputSchema = getSurveyBuilderBasicDetailsSchema({t});

	return (
		<KbListPrimaryCard>
			<Grid>
				<GridCol span={{base: 12, lg: 6}}>
					<KbInputsRenderer inputSchema={inputSchema} />
				</GridCol>
				<GridCol span={12}>
					<SurveyBuilderListCategorySelection
						isLoadingMainCategories={isLoadingMainCategories}
						addCategory={addCategory}
						categorySelectionSchema={categorySelectionSchema}
					/>
				</GridCol>
			</Grid>
		</KbListPrimaryCard>
	);
};
