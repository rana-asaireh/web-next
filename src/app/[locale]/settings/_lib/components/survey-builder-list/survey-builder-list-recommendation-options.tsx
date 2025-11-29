import {KbButton} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Divider, Stack, Text} from '@mantine/core';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import React from 'react';
import {useFieldArray, useFormContext} from 'react-hook-form';
import {ISurvey} from '@settings/_lib/models/survey-builder-list.interface';
import SurveyBuilderListRecommendationOptionsForm from './survey-builder-list-recommendation-options-form';

const SurveyBuilderListRecommendationOptions =
	(): React.ReactElement | null => {
		const t = useTranslations('survey_builder_list');
		const {control} = useFormContext<ISurvey>();
		const {
			fields: recommendationOptionsFields,
			append: appendRecommendationOption,
			remove: removeRecommendationOption
		} = useFieldArray<ISurvey, 'recommendation_options'>({
			control,
			name: 'recommendation_options'
		});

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
								onRemove={() =>
									removeRecommendationOption(index)
								}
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
							onClick={() =>
								appendRecommendationOption({name: ''})
							}
						/>
					</Box>
				</Stack>
			</KbListPrimaryCard>
		);
	};

export default SurveyBuilderListRecommendationOptions;
