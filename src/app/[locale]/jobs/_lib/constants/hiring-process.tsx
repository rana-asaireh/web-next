import InterviewStage from '@jobs/_lib/components/hiring-process/interview/interview-stage';
import OfferStage from '@jobs/_lib/components/hiring-process/offer/offer-stage';
import {HiringProcessStage} from '@jobs/_lib/models/hiring-process.type';
import SuccessfulStage from '@jobs/_lib/components/hiring-process/successful/successful-stage';
import ReviewedStage from '@jobs/_lib/components/hiring-process/reviewed/reviewed-stage';
import UnSuccessfulStage from '@jobs/_lib/components/hiring-process/unsuccessful/unsuccessful-stage';
import PreOfferStage from '../components/hiring-process/pre-offer/pre-offer-stage';
import {IHiringProcessStagePayload} from '@jobs/_lib/models/hiring-process/hiring-process-stages.interface';
import ShortlistedStage from '../components/hiring-process/shortlisted/shortlisted-stage';

export const HIRING_PROCESS_STAGES: Record<
	| 'REVIEWED'
	| 'SHORTLISTED'
	| 'INTERVIEW'
	| 'OFFER'
	| 'SUCCESSFUL'
	| 'UNSUCCESSFUL'
	| 'PRE_OFFER',
	HiringProcessStage
> = {
	REVIEWED: 'reviewed',
	SHORTLISTED: 'shortlisted',
	INTERVIEW: 'interview',
	OFFER: 'offerCycle',
	SUCCESSFUL: 'successful',
	UNSUCCESSFUL: 'unsuccessful',
	PRE_OFFER: 'preOffer'
};

export const HIRING_PROCESS_STATUS = {
	PENDING: 'pending',
	REJECTED: 'rejected',
	ACCEPTED: 'accepted'
};

// Define the hiring process stages component map
export const HIRING_PROCESS_STAGES_COMPONENTS_MAP = {
	[HIRING_PROCESS_STAGES.REVIEWED]:
		ReviewedStage as React.FC<IHiringProcessStagePayload>,
	[HIRING_PROCESS_STAGES.SHORTLISTED]:
		ShortlistedStage as React.FC<IHiringProcessStagePayload>,
	[HIRING_PROCESS_STAGES.INTERVIEW]:
		InterviewStage as React.FC<IHiringProcessStagePayload>,
	[HIRING_PROCESS_STAGES.OFFER]:
		OfferStage as React.FC<IHiringProcessStagePayload>,
	[HIRING_PROCESS_STAGES.SUCCESSFUL]:
		SuccessfulStage as React.FC<IHiringProcessStagePayload>,
	[HIRING_PROCESS_STAGES.UNSUCCESSFUL]: UnSuccessfulStage as React.FC,
	[HIRING_PROCESS_STAGES.PRE_OFFER]:
		PreOfferStage as React.FC<IHiringProcessStagePayload>
};

export const HIRING_PROCESS_API_LINKS = {
	UPLOAD_OFFER: '/jobs-management/offers'
};

export const INTERVIEW_PLATFOEM_TYPE = {
	ZOOM: 'Zoom',
	MICROSOFT_TEAMS: 'Microsoft Teams',
	GOOGLE_MEET: 'Google Meet',
	WEBEX: 'Webex',
	OTHER: 'Other'
};

export const INTERVIEW_TYPE = {
	ONLINE: 'Online',
	FACE_TO_FACE: 'Face to Face'
};

export const TimeType = {
	FIXED: 'fixed',
	CALENDAR: 'calendar'
};

export const PROCESS_LOG_FILE_ACTIONS = [
	'offer_shared',
	'uploaded_document',
	'document_upload',
	'document_approved',
	'document_rejected',
	'document_received'
];

export const STAGES_ORDER: {[key: number]: string} = {
	1: 'applied',
	2: 'reviewed',
	3: 'shortlisted',
	999: 'successful',
	1000: 'unsuccessful'
};

export const FEEDBACK_MAX_LENGTH = 1024;

export const OFFER_TYPES = {
	FILE: 'file',
	LETTER: 'letter'
};

export const INTERVIEW_LOCATIONS_TYPES = {
	MAP: 'map',
	DROPDOWN: 'dropdown'
};

export const INTERVIEW_ADDRESS_TYPES = {
	EMPLOYER_LOCATION: 'EmployerLookup',
	MAP_LOCATION: 'MapLocation'
};
