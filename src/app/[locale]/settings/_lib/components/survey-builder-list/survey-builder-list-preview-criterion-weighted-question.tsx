import React from 'react';
import {Box, Group, Radio, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ISurveyBuilderListPreviewCriterionProps} from '@settings/_lib/models/survey-builder-list.interface';

/**
 * Renders a weighted question criterion with marking criteria radio buttons.
 */
export const SurveyBuilderListPreviewCriterionWeightedQuestion: React.FC<
	ISurveyBuilderListPreviewCriterionProps
> = ({criterion, markingCriteria}) => {
	return (
		<Box>
			<Group justify="space-between" mb="xs">
				<Text fw={500}>{criterion.display_name}</Text>
				{!!criterion?.weight && (
					<Text size="xs" c={LAYOUT_COLORS.SUB_HEADING}>
						({criterion.weight}%)
					</Text>
				)}
			</Group>
			<Radio.Group>
				<Group gap="md">
					{markingCriteria?.map(({value, name}) => (
						<Radio
							key={`mc-${value}-${name}`}
							value={value?.toString()}
							label={name}
							disabled
						/>
					))}
				</Group>
			</Radio.Group>
		</Box>
	);
};
