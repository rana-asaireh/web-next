import React from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ISurveyBuilderThemePreviewRadioGroupProps} from '@settings/_lib/models/survey-builder-themes.interface';

export const SurveyBuilderThemePreviewRadioGroup = ({
	options
}: ISurveyBuilderThemePreviewRadioGroupProps): React.ReactElement => {
	return (
		<KbInputsRenderer
			inputSchema={{
				inputType: INPUT_TYPE.RADIO,
				name: 'radio_group',
				options: options.map((option) => ({
					id: option,
					value: option,
					label: option
				})),
				disabled: true,
				size: 'sm',
				direction: 'row'
			}}
		/>
	);
};
