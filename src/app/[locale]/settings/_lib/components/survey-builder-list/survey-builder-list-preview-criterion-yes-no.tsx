import React from 'react';
import {Box, Group, Radio, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ISurveyBuilderListPreviewCriterionProps} from '@settings/_lib/models/survey-builder-list.interface';

/**
 * Renders a yes/no question criterion with Yes and No radio buttons.
 */
export const SurveyBuilderListPreviewCriterionYesNo: React.FC<
	ISurveyBuilderListPreviewCriterionProps
> = ({criterion}) => {
	const t = useTranslations('survey_builder_list');

	return (
		<Box>
			<Text fw={500} mb="xs">
				{criterion.display_name}
			</Text>
			<Radio.Group>
				<Group gap="md">
					<Radio value="yes" label={t('yes')} disabled />
					<Radio value="no" label={t('no')} disabled />
				</Group>
			</Radio.Group>
		</Box>
	);
};
