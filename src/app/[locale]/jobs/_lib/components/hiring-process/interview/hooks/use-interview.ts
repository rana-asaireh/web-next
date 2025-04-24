import {useState, useEffect} from 'react';
import {IInterviewHookResponse} from '@jobs/_lib/models/hiring-process/interview.interface';
import {
	InterviewLocationType,
	InterviewMeetingType,
	InterviewSchemaType,
	InterviewType
} from '@jobs/_lib/models/hiring-process/interview.type';
import {INTERVIEW_LOCATIONS_TYPES} from '@jobs/_lib/constants/hiring-process';

const useInterview = (): IInterviewHookResponse => {
	const [interviewType, setInterviewType] = useState<{type: InterviewType}>({
		type: 'fixed'
	});
	const [interviewDuration, setInterviewDuration] = useState<{
		duration: number;
	}>({duration: 30});
	const [interviewChannel, setInterviewChannel] = useState<{
		channel: InterviewMeetingType;
	}>({channel: 'online'});
	const [interviewMode, setInterviewMode] =
		useState<InterviewSchemaType>('FixedOnline');
	const [interviewLocationMode, setInterviewLocationMode] =
		useState<InterviewLocationType>(
			INTERVIEW_LOCATIONS_TYPES.DROPDOWN as InterviewLocationType
		);
	const [visibleFields, setVisibleFields] = useState<string[]>([]);

	// define the interview mode which according to it we can define the interview visible fields
	const determineInterviewMode = ({
		interviewType,
		interviewChannel
	}: {
		interviewType: {type: InterviewType};
		interviewChannel: {channel: InterviewMeetingType};
	}): string => {
		const type = interviewType.type;
		const channel = interviewChannel.channel;

		if (type === 'calendar' && channel === 'online') {
			return 'CalendarOnline';
		} else if (type === 'calendar' && channel === 'face_to_face') {
			return 'CalendarFace';
		} else if (type === 'fixed' && channel === 'online') {
			return 'FixedOnline';
		} else if (type === 'fixed' && channel === 'face_to_face') {
			return 'FixedFace';
		}

		return '';
	};

	useEffect(() => {
		const mode = determineInterviewMode({interviewType, interviewChannel});
		if (mode) {
			setInterviewMode(mode as InterviewSchemaType);
		}
	}, [interviewType, interviewChannel]);

	useEffect(() => {
		const fields = updateVisibleFields({interviewMode, interviewDuration});
		setVisibleFields(fields);
	}, [interviewMode, interviewDuration, interviewLocationMode]);

	const interviewModeHandlers: Record<InterviewSchemaType, () => string[]> = {
		FixedOnline: () => [
			'interviewType',
			'link',
			'passcode',
			'onlineMeeting',
			'time',
			'interview_time',
			'timeZone'
		],
		FixedFace: () => [
			'interviewType',
			'time',
			'interview_time',
			'timeZone'
		],
		CalendarOnline: () => [
			'interviewType',
			'calendar_interview_date',
			'link',
			'passcode',
			'onlineMeeting',
			'calendar_time_zone'
		],
		CalendarFace: () => [
			'interviewType',
			'calendar_interview_date',
			'calendar_time_zone'
		]
	};

	const removeFieldFormVisibleInterviewFields = ({
		fields,
		fieldToBeRemoved
	}: {
		fields: string[];
		fieldToBeRemoved: string;
	}): string[] => {
		return fields.filter((field) => field !== fieldToBeRemoved);
	};

	const updateVisibleFields = ({
		interviewMode,
		interviewDuration
	}: {
		interviewMode: InterviewSchemaType;
		interviewDuration: {duration: number};
	}): string[] => {
		// Get fields based on the interview mode
		const fields = interviewModeHandlers[interviewMode]
			? interviewModeHandlers[interviewMode]()
			: [];

		let fieldToAdd = '';
		let fieldToRemove = '';

		// If there is no interview duration set, add custom duration field
		if (!interviewDuration.duration) {
			fields.push('interview_custom_duration');
		}

		if (interviewChannel.channel === 'face_to_face') {
			fieldToAdd =
				interviewLocationMode === INTERVIEW_LOCATIONS_TYPES.MAP
					? 'map_location_text'
					: 'address';
			fieldToRemove =
				interviewLocationMode === INTERVIEW_LOCATIONS_TYPES.MAP
					? 'address'
					: 'map_location_text';

			fields.push(fieldToAdd);
		}

		return removeFieldFormVisibleInterviewFields({
			fields,
			fieldToBeRemoved: fieldToRemove
		});
	};

	return {
		interviewType,
		setInterviewType,
		interviewDuration,
		setInterviewDuration,
		interviewChannel,
		setInterviewChannel,
		visibleFields, // The visible fields for dynamic validation
		setInterviewLocationMode
	};
};

export default useInterview;
