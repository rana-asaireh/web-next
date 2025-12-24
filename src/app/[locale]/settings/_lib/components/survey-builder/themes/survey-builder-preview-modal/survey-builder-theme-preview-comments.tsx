import React from 'react';
import {Stack, Text} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

export const SurveyBuilderThemePreviewComments = ({title}: {title: string}): React.ReactElement => {
	return (
		<Stack gap="md">
			<Text size="lg" fw={500} className="section-head">
				{title}
			</Text>
			<KbInputsRenderer
				inputSchema={{
					inputType: INPUT_TYPE.TEXT_AREA,
					name: 'comments',
					disabled: true,
					minRows: 5
				}}
			/>
		</Stack>
	);
};
