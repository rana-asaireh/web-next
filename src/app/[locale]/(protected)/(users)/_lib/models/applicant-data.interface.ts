import {ILanguages, ISkill} from '@jobs/_lib/models/job-doc';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import {ISocialLinks} from '@users/_lib/models/employer-profile.interface';

export interface IProfileImageOverlayData {
	fullName?: string;
	jobTitle?: string;
	refId?: number;
}

export interface IApplicantContactInformation {
	email?: string;
	mobileNumber?: string;
	socialLinks?: ISocialLinks;
}
export interface IUserProfilePictureData {
	gender?: string;
	pictureUrl?: string;
	isLoadingPictureUrl?: boolean;
	isLoadingData?: boolean;
}

export interface IApplicantOtherInformation {
	lastLoginDate?: string;
	createdAt?: string;
}

export interface IApplicantSkills {
	skills?: ISkill[];
}
export interface IApplicantLanguages {
	languages?: ILanguages[];
}
export interface IApplicantData {
	profilePictureData?: IUserProfilePictureData;
	profileImageOverlayData?: IProfileImageOverlayData;
	applicantContactInformation?: IApplicantContactInformation;
	applicantOtherInformation?: IApplicantOtherInformation;
	applicantSkills?: IApplicantSkills;
	applicantLanguages?: IApplicantLanguages;
	applicantCv?: string;
	applicantData?: {data: IApplicant};
	applicantProfileVideo?: string;
	revalidateApplicantData: ({applicantId}: {applicantId?: string}) => void;
}
