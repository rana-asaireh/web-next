import {KbButton} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Divider, Stack, Text} from '@mantine/core';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {useSurveyBuilderListRecommendationOptions} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-recommendation-options';
import SurveyBuilderListRecommendationOptionsForm from './survey-builder-list-recommendation-options-form';

const SurveyBuilderListRecommendationOptions =
	(): React.ReactElement | null => {
		const t = useTranslations('survey_builder_list');
		const {recommendationOptionsFields, handleRemove, handleAppend} =
			useSurveyBuilderListRecommendationOptions();

		return (
			<KbListPrimaryCard>
				<Stack>
					<Text fw={500} c="black">
						{t('recommendation_options')}
					</Text>
					{!!recommendationOptionsFields.length && <Divider />}
					{recommendationOptionsFields.map(
						(recommendationOption, index) => (
							<SurveyBuilderListRecommendationOptionsForm
								key={recommendationOption.id}
								recommendationOptionIndex={index}
								canRemove={!!recommendationOptionsFields.length}
								onRemove={handleRemove}
								removeIndex={index}
							/>
						)
					)}
					<Divider />
					<Box w={{base: '100%', md: 'fit-content'}}>
						<KbButton
							schema={{
								label: t('add_more'),
								variant: 'light',
								size: 'lg',
								leftSection: <IconPlus size={20} stroke={2} />
							}}
							onClick={handleAppend}
						/>
					</Box>
				</Stack>
			</KbListPrimaryCard>
		);
	};

export default memo(SurveyBuilderListRecommendationOptions);
