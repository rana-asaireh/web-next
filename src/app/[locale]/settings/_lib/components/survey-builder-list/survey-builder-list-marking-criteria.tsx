import {KbButton} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Divider, Stack, Text} from '@mantine/core';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {useSurveyBuilderListMarkingCriteria} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-marking-criteria';
import SurveyBuilderListMarkingCriteriaForm from './survey-builder-list-marking-criteria-form';

const SurveyBuilderListMarkingCriteria = (): React.ReactElement | null => {
	const t = useTranslations('survey_builder_list');
	const {markingCriteriaFields, handleRemove, handleAppend} =
		useSurveyBuilderListMarkingCriteria();

	return (
		<KbListPrimaryCard>
			<Stack>
				<Text fw={500} c="black">
					{t('marking_criteria')}
				</Text>
				<Divider />
				{markingCriteriaFields.map((markingCriteria, index) => (
					<SurveyBuilderListMarkingCriteriaForm
						key={markingCriteria.id}
						markingCriteriaIndex={index}
						canRemove={markingCriteriaFields.length > 1}
						onRemove={handleRemove}
						removeIndex={index}
					/>
				))}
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

export default memo(SurveyBuilderListMarkingCriteria);
