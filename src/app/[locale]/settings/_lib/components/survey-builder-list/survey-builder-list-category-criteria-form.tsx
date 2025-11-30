import {Divider, GridCol} from '@mantine/core';
import React, {memo, useCallback} from 'react';
import {ISurveyBuilderListCategoryCriteriaFormProps} from '@settings/_lib/models/survey-builder-list.interface';
import SurveyBuilderListCategoryCriteriaType from './survey-builder-list-category-criteria-type';
import SurveyBuilderListCategoryCriteriaName from './survey-builder-list-category-criteria-name';
import SurveyBuilderListCategoryCriteriaWeight from './survey-builder-list-category-criteria-weight';

/**
 * Parent form that renders criteria fields.
 * No hook needed here - each child manages its own visibility and layout.
 */
export const SurveyBuilderListCategoryCriteriaForm: React.FC<
	ISurveyBuilderListCategoryCriteriaFormProps
> = ({categoryKey, criteriaIndex, canRemove, onRemove, removeIndex}) => {
	const handleRemove = useCallback(() => {
		onRemove(removeIndex);
	}, [onRemove, removeIndex]);

	return (
		<>
			<GridCol>
				<Divider my="md" />
			</GridCol>
			{/* Each child component includes its own GridCol and handles visibility */}
			<SurveyBuilderListCategoryCriteriaName
				categoryKey={categoryKey}
				criteriaIndex={criteriaIndex}
				canRemove={canRemove}
				onRemove={handleRemove}
			/>
			<SurveyBuilderListCategoryCriteriaWeight
				categoryKey={categoryKey}
				criteriaIndex={criteriaIndex}
			/>
			<SurveyBuilderListCategoryCriteriaType
				categoryKey={categoryKey}
				criteriaIndex={criteriaIndex}
				canRemove={canRemove}
				onRemove={handleRemove}
			/>
		</>
	);
};

export default memo(SurveyBuilderListCategoryCriteriaForm);
