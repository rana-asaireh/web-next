import {Dispatch, SetStateAction, useState} from 'react';
import {useParams} from 'next/navigation';
import {
	IInterviewCreationData,
	IInterviewFormData,
	IInterviewHistoryDoc,
	IInterviewLocation,
	ISlot
} from '@jobs/_lib/models/hiring-process/interview.interface';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {
	INTERVIEW_LOCATIONS_TYPES,
	INTERVIEW_PLATFOEM_TYPE,
	INTERVIEW_TYPE,
	TimeType
} from '@jobs/_lib/constants/hiring-process';
import {
	InterviewLocationType,
	InterviewMeetingType,
	InterviewType
} from '@jobs/_lib/models/hiring-process/interview.type';
import {getCurrentUser} from '@users/_lib/utils/users-management';
import {Errors} from '@core/models/error.class';
import useError from '@hooks/use-error';
import {splitTime} from '@/core/utils/time';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import {getInterviewLocation} from '@jobs/_lib/utils/hiring-process/interview';

export const useSubmitInterview = (): {
	loading: boolean;
	scheduleInterview: ({
		data,
		interviewType
	}: {
		data: IInterviewFormData;
		interviewType: InterviewType;
	}) => Promise<boolean | null>;
	error: Errors | null;
	interviewCreatedResponse: IInterviewHistoryDoc | null;
	setInterviewCreatedResponse: Dispatch<
		SetStateAction<IInterviewHistoryDoc | null>
	>;
	applicationId?: string;
	resetErrors: () => void;
} => {
	const {currentStage} = useInternalStages();
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const [interviewCreatedResponse, setInterviewCreatedResponse] =
		useState<IInterviewHistoryDoc | null>(null);
	const params = useParams();
	const applicationId = params?.['application-id'];

	const getInterviewMeetingType = (channel: string): InterviewMeetingType => {
		return INTERVIEW_TYPE[
			channel.toUpperCase() as keyof typeof INTERVIEW_TYPE
		] as InterviewMeetingType;
	};

	// format online meeting details based on interview type and interview channel
	const formatOnlineMeeting = (data: IInterviewFormData) => {
		const platformKey =
			data.onlineMeeting?.toUpperCase() as keyof typeof INTERVIEW_PLATFOEM_TYPE;

		return [
			{
				meetingType: INTERVIEW_PLATFOEM_TYPE[platformKey],
				link: data.link || '',
				passcode: data.passcode || ''
			}
		];
	};

	// format interview slots based on the interview type
	const formatInterviewSlots = ({
		data,
		interviewType
	}: {
		data: IInterviewFormData;
		interviewType: InterviewType;
	}): ISlot[] => {
		const interviewChannelKey = data.interviewType?.toUpperCase() || '';
		const addressType = data?.address_type;
		const interviewLocation = getInterviewLocation({
			locationType: addressType as InterviewLocationType,
			location:
				(addressType === INTERVIEW_LOCATIONS_TYPES.MAP
					? data?.map_location_text
					: data?.address) || ''
		}) as IInterviewLocation;

		if (
			interviewType === TimeType.CALENDAR &&
			Array.isArray(data.calendar_interview_date)
		) {
			return data.calendar_interview_date.map((slot) => ({
				interviewType: getInterviewMeetingType(interviewChannelKey),
				duration: data.interview_duration,
				time: slot,
				onlineMeeting:
					data.interviewType == 'online'
						? formatOnlineMeeting(data)
						: [],
				timeZone: data.calendar_time_zone,
				interviewLocation
			}));
		}

		return [
			{
				interviewType: getInterviewMeetingType(interviewChannelKey),
				duration: data.interview_duration,
				time: generateInterviewDateTime({
					time: data?.interview_time,
					date: data?.time as string
				}),
				onlineMeeting: formatOnlineMeeting(data),
				timeZone: data.timeZone,
				interviewLocation
			}
		];
	};

	const formatInterviewPayload = ({
		data,
		interviewType,
		userId,
		applicationId,
		currentStageId
	}: {
		data: IInterviewFormData;
		interviewType: InterviewType;
		userId: string;
		applicationId: string;
		currentStageId: string;
	}): IInterviewCreationData => {
		return {
			jobApplication: applicationId,
			currentStage: currentStageId,
			interviewTimeType: data.interview_type,
			interviewers: [
				{
					interviewer: userId
				}
			],
			slots: formatInterviewSlots({
				data,
				interviewType
			})
		};
	};

	// Output ex: 2024-10-30T03:50:00.000Z
	const generateInterviewDateTime = ({
		time,
		date
	}: {
		time: string;
		date: string;
	}): string => {
		const [hours, minutes] = splitTime({time});
		const interviewDate = new Date(date);
		interviewDate.setUTCHours(hours, minutes, 0, 0);

		return interviewDate.toISOString();
	};

	const scheduleInterview = async ({
		data,
		interviewType
	}: {
		data: IInterviewFormData;
		interviewType: InterviewType;
	}): Promise<boolean | null> => {
		setLoading(true);
		resetErrors();
		const user = await getCurrentUser();
		try {
			const transformedData = formatInterviewPayload({
				data,
				interviewType,
				userId: user?._id || '',
				applicationId: applicationId as string,
				currentStageId: currentStage?.stage?._id as string
			});
			const response = await jbFetch<IInterviewHistoryDoc>(
				HIRING_PROCESS_API_LINKS.CREATE_INTERVIEW,
				{
					method: 'POST',
					payload: transformedData
				}
			);

			setInterviewCreatedResponse(response);
			setLoading(false);

			return false;
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);

			return true;
		} finally {
			setLoading(false);
		}
	};

	return {
		interviewCreatedResponse,
		applicationId: applicationId as string,
		loading,
		error,
		resetErrors,
		scheduleInterview,
		setInterviewCreatedResponse
	};
};
