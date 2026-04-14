import {Box, Divider} from '@mantine/core';
import React, {Fragment, memo} from 'react';
import {useTranslations} from 'next-intl';
import {SurveyBuilderListCategoryCriteriaForm} from './survey-builder-list-category-criteria-form';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useFieldArray} from 'react-hook-form';
import SurveyBuilderListCategoryCriteriasTotalWeightWarningMessage from './survey-builder-list-category-criterias-total-weight-warning-message';

const SurveyBuilderListCategoryCriteriasSection: React.FC<{categoryKey: string}> = ({categoryKey}) => {
	const t = useTranslations('survey_builder');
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
						<SurveyBuilderListCategoryCriteriaForm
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
			<SurveyBuilderListCategoryCriteriasTotalWeightWarningMessage categoryKey={categoryKey} />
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

export default memo(SurveyBuilderListCategoryCriteriasSection);
