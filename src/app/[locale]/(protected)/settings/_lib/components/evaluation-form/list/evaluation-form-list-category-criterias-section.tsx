import {Box, Divider} from '@mantine/core';
import React, {Fragment, memo} from 'react';
import {useTranslations} from 'next-intl';
import {EvaluationFormListCategoryCriteriaForm} from './evaluation-form-list-category-criteria-form';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useFieldArray} from 'react-hook-form';
import EvaluationFormListCategoryCriteriasTotalWeightWarningMessage from './evaluation-form-list-category-criterias-total-weight-warning-message';

const EvaluationFormListCategoryCriteriasSection: React.FC<{categoryKey: string}> = ({categoryKey}) => {
	const t = useTranslations('evaluation_form');
	const {
		fields: criteriaFields,
		append: appendCriteria,
		remove: removeCriteria
	} = useFieldArray({
		name: `${categoryKey}.criteria`
	});

	const handleAddCriteria = () => {
		appendCriteria({
			display_name: '',
			weight: '',
			type: 'weighted_question'
		});
	};

	return (
		<>
			{criteriaFields.map((criteriaField, criteriaIndex) => {
				return (
					<Fragment key={criteriaField.id}>
						<Divider my="sm" />
						<EvaluationFormListCategoryCriteriaForm
							key={criteriaField.id}
							categoryKey={categoryKey}
							criteriaIndex={criteriaIndex}
							canRemove={criteriaFields.length > 1}
							onRemove={() => removeCriteria(criteriaIndex)}
							removeIndex={criteriaIndex}
						/>
					</Fragment>
				);
			})}
			<EvaluationFormListCategoryCriteriasTotalWeightWarningMessage categoryKey={categoryKey} />
			<Divider />
			<Box w={{base: '100%', md: 'fit-content'}}>
				<KbButton
					schema={{
						label: t('add_more'),
						variant: 'light',
						size: 'lg',
						leftSection: <IconPlus size={20} stroke={2} />
					}}
					onClick={handleAddCriteria}
				/>
			</Box>
		</>
	);
};

export default memo(EvaluationFormListCategoryCriteriasSection);
