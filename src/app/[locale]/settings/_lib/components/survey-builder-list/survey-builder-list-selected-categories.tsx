import React from 'react';
import {ISurveyBuilderListSelectedCategoriesProps} from '@settings/_lib/models/survey-builder-list.interface';
import {useLocale} from 'next-intl';
import SurveyBuilderListCategoryCard from './survey-builder-list-category-card';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {InputError, Stack} from '@mantine/core';

export const SurveyBuilderListSelectedCategories: React.FC<
	ISurveyBuilderListSelectedCategoriesProps
> = ({surveyCategoriesFields, onRemoveCategory}) => {
	const locale = useLocale();

	return (
		<Stack>
			{surveyCategoriesFields?.map((surveyCategory, index) => {
				return (
					<SurveyBuilderListCategoryCard
						key={surveyCategory._id}
						categoryIndex={index}
						categoryName={getFieldTranslation({
							field: surveyCategory,
							translationKey: 'name',
							locale
						})}
						onRemove={() => onRemoveCategory(surveyCategory._id)}
					/>
				);
			})}
			<InputError id="categories" />
		</Stack>
	);
};
