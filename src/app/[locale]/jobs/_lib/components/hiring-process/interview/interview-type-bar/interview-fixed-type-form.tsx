'use client';

import {useTranslations} from 'next-intl';
import {Box, Flex} from '@mantine/core';
import {getInterviewFixedTypeSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-fixed-type-schema';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';

const InterviewFixedTypeForm = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const {lookupType} = useUserLookupType();
	const interviewFixedTypeForm = getInterviewFixedTypeSchema({
		t,
		lookupType
	});

	return (
		<Flex direction={{xs: 'column', lg: 'row'}} gap="md">
			{interviewFixedTypeForm?.map((input) => {
				return (
					<Box key={input.name} w="100%">
						<KbInputsRenderer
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
