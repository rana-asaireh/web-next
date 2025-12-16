import React from 'react';
import {Button} from '@mantine/core';
import {ISurveyBuilderThemePreviewButtonGroupProps} from '@settings/_lib/models/survey-builder-themes.interface';

export const SurveyBuilderThemePreviewButtonsGroup = ({
	options
}: ISurveyBuilderThemePreviewButtonGroupProps): React.ReactElement => {
	return (
		<Button.Group>
			{options.map((option, index) => (
				<Button key={`${option}-${index}`} variant="default" c="gray" fullWidth size="md">
					{option}
				</Button>
			))}
		</Button.Group>
	);
};
