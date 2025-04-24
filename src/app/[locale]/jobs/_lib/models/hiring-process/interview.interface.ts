import {
	InterviewLocationType,
	InterviewMeetingType,
	InterviewType
} from './interview.type';
import {
	ITranslations,
	ITranslatedEntity
} from '@/core/ui/components/models/translation.interface';

export interface IInterviewHookResponse {
	interviewType: {type: string};
	setInterviewType: React.Dispatch<
		React.SetStateAction<{type: InterviewType}>
	>;
	interviewDuration: {
		duration: number;
	};
	setInterviewDuration: React.Dispatch<
		React.SetStateAction<{
			duration: number;
		}>
	>;
	interviewChannel: {channel: InterviewMeetingType};
	setInterviewChannel: React.Dispatch<
		React.SetStateAction<{
			channel: InterviewMeetingType;
		}>
	>;
	visibleFields: string[];
	setInterviewLocationMode: React.Dispatch<
		React.SetStateAction<InterviewLocationType>
	>;
}

export interface IInterviewFormData {
	interview_type: InterviewType;
	interview_duration: number;
	interview_custom_duration: number;
	interviewType: InterviewMeetingType;
	link?: string;
	passcode?: string;
	onlineMeeting?: string;
	timeZone: string;
	calendar_time_zone: string;
	time: string | Date;
	calendar_interview_date: string | Date | [string] | [Date];
	interview_time: string; // Time in HH:mm format
	address?: string;
	address_type?: string;
	map_location_text?: string;
}

export interface IOnlineMeeting {
	meetingType: string;
	link: string;
	passcode: string;
}

export interface ISlot {
	interviewType: InterviewMeetingType;
	onlineMeeting?: IOnlineMeeting[];
	timeZone: string;
	time: string | Date | [string] | [Date];
	duration: number;
	interviewLocation?: IInterviewLocation;
}

export interface IInterviewLocation {
	_id?: string;
	type: string;
	address?: string | IInterviewAddress;
	mapLocation?: string;
}

export interface IInterviewLocationPayload {
	locationType: InterviewLocationType;
	location?: string;
}
export interface IInterviewInterviewer {
	interviewer: string;
}

export interface IInterviewCreationData {
	jobApplication: string;
	currentStage: string;
	interviewTimeType: InterviewType;
	interviewers: IInterviewInterviewer[];
	slots: ISlot[];
}

export interface IInterviewHistory {
	page: number;
	size: number;
	total: number;
	pages: number;
	docs: IInterviewHistoryDoc[];
}
export interface IInterviewHistoryDoc {
	interviewTimeType: string;
	details: IInterviewDetails;
	status: string;
	active: boolean;
	deleted: boolean;
	stage: {_id: string; status: string; translations: ITranslations};
	slots: ISlot[];
	createdAt: string;
}

export interface IInterviewDetails {
	duration: number;
	time: string;
	onlineMeeting: IOnlineMeeting[];
	timeZone: ITranslatedEntity;
	address: IInterviewAddress;
	interviewLocation?: IInterviewLocation;
	response: {
		reason?: string;
	};
}

export interface IInterviewAddress {
	_id: string;
	name: string;
	type: string;
	mapLocation?: string;
	translations: ITranslations;
}

export interface IUseInterviewDetailsResponse {
	locale: string;
	interviewType?: string;
	isOnlineInterview: boolean;
	timeZone?: string;
	rejectionReason?: string;
	interviewLocation?: IInterviewLocation;
	addressLocation?: string;
	addressLocationLink?: string;
	mapLocationLink?: string;
	interviewOnlineMeeting?: IOnlineMeeting;
	interviewDate?: string;
}
