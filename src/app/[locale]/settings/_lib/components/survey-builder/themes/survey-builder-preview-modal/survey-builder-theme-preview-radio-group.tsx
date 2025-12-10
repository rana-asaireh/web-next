import React from 'react';
import {Radio, Flex} from '@mantine/core';
import {KbRadio} from '@bloovo/web-core/inputs';
import {ISurveyBuilderThemePreviewRadioGroupProps} from '@settings/_lib/models/survey-builder-themes.interface';

export const SurveyBuilderThemePreviewRadioGroup = ({
	options
}: ISurveyBuilderThemePreviewRadioGroupProps): React.ReactElement => {
	return (
		<Radio.Group>
			<Flex gap="md" wrap="wrap">
				{options.map((option) => (
					<KbRadio
						key={option}
						// to ensure KbRadio is not checked
						value={'undefined'}
						schema={{
							name: 'radio_group',
							options: [
								{
									id: option,
									value: option,
									label: option
								}
							],
							disabled: true,
							size: 'sm'
						}}
					/>
				))}
			</Flex>
		</Radio.Group>
	);
};
