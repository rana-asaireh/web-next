'use client';

import {useTranslations} from 'next-intl';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {Group} from '@mantine/core';
import {getInterviewLinkSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-link-schema';

const InterviewLink = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const interviewLinkFormSchema = getInterviewLinkSchema({t});

	return (
		<Group grow align="normal">
			{interviewLinkFormSchema?.map((input) => {
				return (
					<JbInputsRenderer key={input.name} inputSchema={input} />
				);
			})}
		</Group>
	);
};

export default InterviewLink;
