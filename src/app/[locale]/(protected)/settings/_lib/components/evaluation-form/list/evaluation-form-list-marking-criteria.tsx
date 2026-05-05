import {KbButton} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Divider, Stack, Text} from '@mantine/core';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import EvaluationFormListMarkingCriteriaForm from './evaluation-form-list-marking-criteria-form';
import {IEvaluationForm} from '@settings/_lib/models/evaluation-form.interface';
import {useFieldArray} from 'react-hook-form';

const EvaluationFormListMarkingCriteria = (): React.ReactElement | null => {
	const t = useTranslations('evaluation_form');
	const {
		fields: markingCriteriaFields,
		append: appendMarkingCriteria,
		remove: removeMarkingCriteria
	} = useFieldArray<IEvaluationForm, 'evaluation_marking_criteria'>({
		name: 'evaluation_marking_criteria'
	});

	return (
		<KbListPrimaryCard>
			<Stack>
				<Text fw="bold" c="black">
					{t('marking_criteria')}
				</Text>
				<Divider />
				{markingCriteriaFields.map((markingCriteria, index) => (
					<EvaluationFormListMarkingCriteriaForm
						key={markingCriteria.id}
						markingCriteriaIndex={index}
						canRemove={markingCriteriaFields.length > 1}
						onRemove={() => removeMarkingCriteria(index)}
						removeIndex={index}
					/>
				))}
				<Divider mt="xs" />
				<Box w={{base: '100%', md: 'fit-content'}}>
					<KbButton
						schema={{
							label: t('add_more'),
							variant: 'light',
							size: 'lg',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={() => appendMarkingCriteria({name: '', value: undefined})}
					/>
				</Box>
			</Stack>
		</KbListPrimaryCard>
	);
};

export default memo(EvaluationFormListMarkingCriteria);
