import React, {memo} from 'react';
import {ISurveyBuilderListSelectedCategoriesProps} from '@settings/_lib/models/survey-builder-list.interface';
import SurveyBuilderListCategoryCard from './survey-builder-list-category-card';
import {InputError, Stack} from '@mantine/core';
import {useSurveyBuilderListSelectedCategories} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-selected-categories';

const SurveyBuilderListSelectedCategories: React.FC<
	ISurveyBuilderListSelectedCategoriesProps
> = ({formCategories}) => {
	const {surveyCategoriesFields, removeCategory} =
		useSurveyBuilderListSelectedCategories({formCategories});

	return (
		<Stack>
			{surveyCategoriesFields?.map((surveyCategory, index) => {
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
