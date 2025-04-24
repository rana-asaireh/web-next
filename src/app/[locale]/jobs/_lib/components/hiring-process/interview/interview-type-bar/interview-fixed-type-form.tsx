'use client';

import {useTranslations} from 'next-intl';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {Box, Flex} from '@mantine/core';
import {getInterviewFixedTypeSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-fixed-type-schema';

const InterviewFixedTypeForm = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const interviewFixedTypeForm = getInterviewFixedTypeSchema({t});

	return (
		<Flex direction={{xs: 'column', lg: 'row'}} gap="md">
			{interviewFixedTypeForm?.map((input) => {
				return (
					<Box key={input.name} w="100%">
						<JbInputsRenderer
							key={input.name}
							inputSchema={input}
						/>
					</Box>
				);
			})}
		</Flex>
	);
};

export default InterviewFixedTypeForm;
