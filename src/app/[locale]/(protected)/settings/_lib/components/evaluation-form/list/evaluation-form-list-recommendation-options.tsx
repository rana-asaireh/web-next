import {KbButton} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Divider, Stack, Text} from '@mantine/core';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import EvaluationFormListRecommendationOptionsForm from './evaluation-form-list-recommendation-options-form';
import {IEvaluationForm} from '@settings/_lib/models/evaluation-form.interface';
import {useFieldArray} from 'react-hook-form';

const EvaluationFormListRecommendationOptions = (): React.ReactElement | null => {
	const t = useTranslations('evaluation_form');
	const {
		fields: recommendationOptionsFields,
		append: appendRecommendationOption,
		remove: removeRecommendationOption
	} = useFieldArray<IEvaluationForm, 'recommendation_options'>({
		name: 'recommendation_options'
	});

	return (
		<KbListPrimaryCard>
			<Stack>
				<Text fw="bold" c="black">
					{t('recommendation_options')}
				</Text>
				{!!recommendationOptionsFields.length && <Divider />}
				{recommendationOptionsFields.map((recommendationOption, index) => (
					<EvaluationFormListRecommendationOptionsForm
						key={recommendationOption.id}
						recommendationOptionIndex={index}
						canRemove={!!recommendationOptionsFields.length}
						onRemove={() => removeRecommendationOption(index)}
						removeIndex={index}
					/>
				))}
				<Divider mt="xs" />
				<Box w={{base: '100%', md: 'fit-content'}}>
					<KbButton
						schema={{
							label: recommendationOptionsFields?.length > 0 ? t('add_more') : t('add'),
							variant: 'light',
							size: 'lg',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={() => appendRecommendationOption({name: ''})}
					/>
				</Box>
			</Stack>
		</KbListPrimaryCard>
	);
};

export default memo(EvaluationFormListRecommendationOptions);
