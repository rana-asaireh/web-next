'use client';

import {useTranslations} from 'next-intl';
import {getInterviewChannelsSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-channels-schema';
import {Flex} from '@mantine/core';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {useFormContext} from 'react-hook-form';
import {useEffect} from 'react';
import {InterviewMeetingType} from '@jobs/_lib/models/hiring-process/interview.type';

const InterviewChannels = ({
	setInterviewChannel
}: {
	setInterviewChannel: React.Dispatch<
		React.SetStateAction<{
			channel: InterviewMeetingType;
		}>
	>;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const {watch} = useFormContext();
	const interviewChannelsSchema = getInterviewChannelsSchema({t});

	const interviewChannel = watch('interviewType');

	useEffect(() => {
		setInterviewChannel({channel: interviewChannel || 'online'});
	}, [interviewChannel]);

	return (
		<Flex>
			{interviewChannelsSchema?.map((input) => {
				return (
					<JbInputsRenderer key={input.name} inputSchema={input} />
				);
			})}
		</Flex>
	);
};

export default InterviewChannels;
