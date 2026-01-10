import {Box, Divider, Grid, GridCol} from '@mantine/core';
import React, {Fragment, memo} from 'react';
import {useTranslations} from 'next-intl';
import {SurveyBuilderListCategoryCriteriaForm} from './survey-builder-list-category-criteria-form';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useSurveyBuilderListCategoryCriteriasSection} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-category-criterias-section';
import {ISurveyBuilderListCategoryCriteriaSectionProps} from '@settings/_lib/models/survey-builder.interface';

const SurveyBuilderListCategoryCriteriasSection: React.FC<ISurveyBuilderListCategoryCriteriaSectionProps> = ({
	categoryKey
}) => {
	const t = useTranslations('survey_builder');
	const {criteriaFields, handleAddCriteria, handleRemoveCriteria} =
		useSurveyBuilderListCategoryCriteriasSection(categoryKey);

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
								onRemove={handleRemoveCriteria}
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
