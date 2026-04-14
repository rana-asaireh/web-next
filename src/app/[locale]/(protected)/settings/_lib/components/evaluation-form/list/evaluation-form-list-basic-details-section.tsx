import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import React from 'react';
import {getEvaluationFormNameSchema} from '@settings/_lib/utils/evaluation-form-list.schema';
import {Divider, Grid} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {EvaluationFormListCategorySelection} from './evaluation-form-list-category-selection';
import {IEvaluationFormCategorySectionProps} from '@settings/_lib/models/evaluation-form.interface';

export const EvaluationFormListBasicDetailsSection: React.FC<IEvaluationFormCategorySectionProps> = ({
	categorySelectionSchema,
	addCategory,
	onCategoryChange
}) => {
	const t = useTranslations('evaluation_form');
	const evaluationFormNameSchema = getEvaluationFormNameSchema({t});

	return (
		<KbListPrimaryCard>
			<Grid>
				<Grid.Col span={{base: 12, lg: 4}}>
					<KbInputsRenderer inputSchema={evaluationFormNameSchema} />
				</Grid.Col>
				<Grid.Col span={12}>
					<Divider mt="sm" />
				</Grid.Col>
				<Grid.Col span={12}>
					<EvaluationFormListCategorySelection
						categorySelectionSchema={categorySelectionSchema}
						addCategory={addCategory}
						onCategoryChange={onCategoryChange}
					/>
				</Grid.Col>
			</Grid>
		</KbListPrimaryCard>
	);
};
