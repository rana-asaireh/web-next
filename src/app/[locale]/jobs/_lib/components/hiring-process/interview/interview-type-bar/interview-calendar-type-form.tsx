'use client';

import {useTranslations} from 'next-intl';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {getInterviewCalendarTypeSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-calendar-type-schema';

const InterviewCalendarTypeForm = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const interviewCalendarTypeForm = getInterviewCalendarTypeSchema({t});

	return (
		<>
			{interviewCalendarTypeForm?.map((input) => {
				return (
					<JbInputsRenderer key={input.name} inputSchema={input} />
				);
			})}
		</>
	);
};

export default InterviewCalendarTypeForm;
