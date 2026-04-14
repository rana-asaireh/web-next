import React from 'react';
import {Box, Grid, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IInterviewerInformationProps} from '@settings/_lib/models/feedback-form.interface';
import {getInterviewerInformationSchema} from '@settings/_lib/utils/feedback-form.schema';

export const InterviewerInformation: React.FC<IInterviewerInformationProps> = ({isPreviewMode = false}) => {
	const t = useTranslations('evaluation_form');
	const schema = getInterviewerInformationSchema({
		t,
		disabled: isPreviewMode
	});

	return (
		<Box>
			<Text fz="18px" fw={500}>
				{t('interviewer_information')}
			</Text>
			<Grid gutter="md">
				{schema.map((item) => (
					<Grid.Col key={item.name} span={item.columnsSpan}>
						<KbInputsRenderer inputSchema={item} />
					</Grid.Col>
				))}
			</Grid>
		</Box>
	);
};
