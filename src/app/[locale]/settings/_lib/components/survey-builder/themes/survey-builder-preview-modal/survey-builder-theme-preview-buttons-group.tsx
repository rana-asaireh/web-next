import React, {useState} from 'react';
import {Box} from '@mantine/core';
import {KbRadio} from '@bloovo/web-core/inputs';
import {ISurveyBuilderThemePreviewButtonGroupProps} from '@settings/_lib/models/survey-builder-themes.interface';

export const SurveyBuilderThemePreviewButtonsGroup = ({
	options
}: ISurveyBuilderThemePreviewButtonGroupProps): React.ReactElement => {
	const [selectedOption, setSelectedOption] = useState<{value: string}>({
		value: ''
	});

	return (
		<Box className="criteria-input">
			<KbRadio
				schema={
					{
						name: 'surveyBuilderThemePreviewButtons',
						type: 'radioCardConnected',
						size: 'sm',
						options: options.map((option, index) => ({
							id: index,
							value: option,
							label: option
						}))
					} as never
				}
				value={selectedOption.value}
				onChange={setSelectedOption}
			/>
		</Box>
	);
};
