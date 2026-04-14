import React, {memo} from 'react';
import {ISurveyBuilderListSelectedCategoriesProps} from '@settings/_lib/models/survey-builder.interface';
import SurveyBuilderListCategoryCard from './survey-builder-list-category-card';
import {InputError, Stack} from '@mantine/core';

/**
 * Renders the list of selected category cards.
 * Receives categoriesFields and removeCategory from parent via props.
 */
const SurveyBuilderListSelectedCategories: React.FC<ISurveyBuilderListSelectedCategoriesProps> = ({
	categoriesFields,
	removeCategory
}) => {
	return (
		<Stack>
			{categoriesFields?.map((surveyCategory, index) => {
				return (
					<SurveyBuilderListCategoryCard
						key={surveyCategory.id}
						categoryIndex={index}
						category={surveyCategory}
						onRemove={removeCategory}
					/>
				);
			})}
			<InputError id="categories" />
		</Stack>
	);
};

export default memo(SurveyBuilderListSelectedCategories);
