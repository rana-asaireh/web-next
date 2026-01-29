import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import React from 'react';
import {getSurveyBuilderNameSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {Divider, Grid} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {SurveyBuilderListCategorySelection} from './survey-builder-list-category-selection';
import {ISurveyBuilderCategorySectionProps} from '@settings/_lib/models/survey-builder.interface';

export const SurveyBuilderListBasicDetailsSection: React.FC<ISurveyBuilderCategorySectionProps> = ({
	categorySelectionSchema,
	addCategory,
	onCategoryChange
}) => {
	const t = useTranslations('survey_builder');
	const surveyNameSchema = getSurveyBuilderNameSchema({t});

	return (
		<KbListPrimaryCard>
			<Grid>
				<Grid.Col span={{base: 12, lg: 4}}>
					<KbInputsRenderer inputSchema={surveyNameSchema} />
				</Grid.Col>
				<Grid.Col span={12}>
					<Divider mt="sm" />
				</Grid.Col>
				<Grid.Col span={12}>
					<SurveyBuilderListCategorySelection
						categorySelectionSchema={categorySelectionSchema}
						addCategory={addCategory}
						onCategoryChange={onCategoryChange}
					/>
				</Grid.Col>
			</Grid>
		</KbListPrimaryCard>
	);
};
