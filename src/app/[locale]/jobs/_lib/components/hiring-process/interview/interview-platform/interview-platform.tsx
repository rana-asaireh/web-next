'use client';

import {useTranslations} from 'next-intl';
import {Flex} from '@mantine/core';
import {getInterviewPlatformsSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-platform-schema';
import {KbInputsRenderer} from '@bloovo/web-core/ui';

const InterviewPlatform = ({
	disabled = false
}: {
	disabled?: boolean;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const interviewPlatformsSchema = getInterviewPlatformsSchema({t});

	return (
		<Flex>
			{interviewPlatformsSchema?.map((input) => {
				return (
					<KbInputsRenderer
						key={input.name}
						inputSchema={{...input, disabled}}
					/>
				);
			})}
		</Flex>
	);
};

export default InterviewPlatform;
