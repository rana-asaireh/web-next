'use client';

import {useTranslations} from 'next-intl';
import {Flex} from '@mantine/core';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {getInterviewPlatformsSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-platform-schema';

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
					<JbInputsRenderer
						key={input.name}
						inputSchema={{...input, disabled}}
					/>
				);
			})}
		</Flex>
	);
};

export default InterviewPlatform;
