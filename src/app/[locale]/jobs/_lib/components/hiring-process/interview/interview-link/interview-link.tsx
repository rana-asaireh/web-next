'use client';

import {useTranslations} from 'next-intl';
import {Group} from '@mantine/core';
import {getInterviewLinkSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-link-schema';
import {KbInputsRenderer} from '@bloovo/web-core/ui';

const InterviewLink = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const interviewLinkFormSchema = getInterviewLinkSchema({t});

	return (
		<Group grow align="normal">
			{interviewLinkFormSchema?.map((input) => {
				return (
					<KbInputsRenderer key={input.name} inputSchema={input} />
				);
			})}
		</Group>
	);
};

export default InterviewLink;
