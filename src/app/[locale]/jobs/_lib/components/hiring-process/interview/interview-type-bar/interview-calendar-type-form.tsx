'use client';

import {useTranslations} from 'next-intl';
import {getInterviewCalendarTypeSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-calendar-type-schema';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';

const InterviewCalendarTypeForm = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const {lookupType} = useUserLookupType();

	const interviewCalendarTypeForm = getInterviewCalendarTypeSchema({
		t,
		lookupType
	});

	return (
		<>
			{interviewCalendarTypeForm?.map((input) => {
				return (
					<KbInputsRenderer key={input.name} inputSchema={input} />
				);
			})}
		</>
	);
};

export default InterviewCalendarTypeForm;
