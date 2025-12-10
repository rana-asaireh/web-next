import React from 'react';
import {Stack, Text} from '@mantine/core';
import {KbTextAreaInput} from '@bloovo/web-core/inputs';

export const SurveyBuilderThemePreviewComments = ({title}: {title: string}): React.ReactElement => {
	return (
		<Stack gap="md" w="100%">
			<Text size="lg" fw={500}>
				{title}
			</Text>
			<KbTextAreaInput
				schema={{
					name: 'comments',
					disabled: true,
					minRows: 5
				}}
				value=""
			/>
		</Stack>
	);
};
