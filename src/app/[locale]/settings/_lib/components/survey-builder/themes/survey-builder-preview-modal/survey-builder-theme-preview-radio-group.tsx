import React from 'react';
import {Box} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ISurveyBuilderThemePreviewOptionsProps} from '@settings/_lib/models/survey-builder-themes.interface';

export const SurveyBuilderThemePreviewRadioGroup = ({
	options,
	isPreviewMode
}: ISurveyBuilderThemePreviewOptionsProps): React.ReactElement => {
	return (
		<Box className="criteria-input">
			<KbInputsRenderer
				inputSchema={{
					inputType: INPUT_TYPE.RADIO,
					name: 'radio_group',
					options: options.map((option) => ({
						id: option,
						value: option,
						label: option
					})),
					disabled: isPreviewMode,
					size: 'sm',
					direction: 'row'
				}}
			/>
		</Box>
	);
};
