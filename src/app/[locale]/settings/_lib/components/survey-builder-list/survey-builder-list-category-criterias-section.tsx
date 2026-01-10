import {Box, Divider, Grid, GridCol} from '@mantine/core';
import React, {Fragment, memo} from 'react';
import {useTranslations} from 'next-intl';
import {SurveyBuilderListCategoryCriteriaForm} from './survey-builder-list-category-criteria-form';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {ISurveyBuilderListCategoryCriteriaSectionProps} from '@settings/_lib/models/survey-builder.interface';
import {useFieldArray} from 'react-hook-form';

const SurveyBuilderListCategoryCriteriasSection: React.FC<ISurveyBuilderListCategoryCriteriaSectionProps> = ({
	categoryKey
}) => {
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
			<Grid gutter="sm">
				{criteriaFields.map((criteriaField, criteriaIndex) => {
					return (
						<Fragment key={criteriaField.id}>
							<GridCol>
								<Divider my="md" />
							</GridCol>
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
			</Grid>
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
