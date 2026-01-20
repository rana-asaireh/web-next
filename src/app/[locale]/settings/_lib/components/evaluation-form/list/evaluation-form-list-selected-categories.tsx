import React, {memo} from 'react';
import {IEvaluationFormListSelectedCategoriesProps} from '@settings/_lib/models/evaluation-form.interface';
import EvaluationFormListCategoryCard from './evaluation-form-list-category-card';
import {InputError, Stack} from '@mantine/core';

/**
 * Renders the list of selected category cards.
 * Receives categoriesFields and removeCategory from parent via props.
 */
const EvaluationFormListSelectedCategories: React.FC<IEvaluationFormListSelectedCategoriesProps> = ({
	categoriesFields,
	removeCategory
}) => {
	return (
		<Stack>
			{categoriesFields?.map((evaluationFormCategory, index) => {
				return (
					<EvaluationFormListCategoryCard
						key={evaluationFormCategory.id}
						categoryIndex={index}
						category={evaluationFormCategory}
						onRemove={removeCategory}
					/>
				);
			})}
			<InputError id="categories" />
		</Stack>
	);
};

export default memo(EvaluationFormListSelectedCategories);
