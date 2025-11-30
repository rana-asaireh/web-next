import React from 'react';
import {Card, Radio, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ISurveyBuilderListPreviewRecommendationOptionsProps} from '@settings/_lib/models/survey-builder-list.interface';

/**
 * Recommendation options section for survey preview.
 */
export const SurveyBuilderListPreviewRecommendationOptions: React.FC<
	ISurveyBuilderListPreviewRecommendationOptionsProps
> = ({recommendationOptions}) => {
	const t = useTranslations('survey_builder_list');

	return (
		<Card withBorder p="md">
			<Text fw={600} mb="sm">
				{t('recommendation')}
			</Text>
			<Radio.Group>
				<Stack gap="sm">
					{recommendationOptions.map((option, index) => (
						<Radio
							key={`${index}-${option.name}`}
							value={option.name}
							label={option.name}
							disabled
						/>
					))}
				</Stack>
			</Radio.Group>
		</Card>
	);
};
