import {Errors, IEntity} from '@bloovo/web-core/models';
import {InputSchema, ITranslatedEntity} from '@bloovo/web-core/ui';
import {ISkill} from '@jobs/_lib/models/job-doc';
import {IUserLightData, IUserFullData} from './user-data.interface';
import {ICurrency} from '@settings/_lib/models/website-settings.interface';
import {IInternalDataHubFields} from '@users/_lib/models/internal-data-hub.interface';
import {IWorkExperience} from '@jobs/_lib/models/applicant.interface';
import React from 'react';
import {
	FieldArrayWithId,
	UseFieldArrayAppend,
	UseFieldArrayRemove,
	UseFieldArrayUpdate,
	UseFormReturn
} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {addCertificatesSchema} from '@agency/_lib/utils/agency-shared-jobs.schema';

export interface IProfileFileDetails {
	_id: string;
	fileDetails: {
		name: string;
		type: string;
	};
}

export interface IBaseCandidateInfo {
	jssi?: string;
	full_name?: string;
	job_by_title?: string;
	last_login_date?: string;
	company?: string;
	current_country_of_residence?: ITranslatedEntity;
	current_city_of_residence?: ITranslatedEntity;
	work_experiences?: IWorkExperience[];
	internal_database_fields?: IInternalDataHubFields;
	completed?: boolean;
	is_internal?: boolean;
	uploaded_by?: UploadedBy;
}
export interface UploadedBy {
	user: string;
	at: Date;
	name: string;
	from: string;
	source: string;
}
export interface ICandidateItem extends IBaseCandidateInfo {
	_id: string;
	created_at: string;
	nationality?: ITranslatedEntity;
	years_of_experience: string;
	preferred_currency?: ICurrency;
	expected_monthly_salary: number;
	expected_monthly_salary_to_sys_currency: number;
	profile_picture?: string;
	highest_education: ITranslatedEntity;
	skills: ISkill[];
}

export interface IJobseeker {
	_id: string;
	currentCityOfResidence: IEntity;
	currentCountryOfResidence: IEntity;
	fullName: string;
	isActive: boolean;
	nationality: IEntity;
	functionalArea: IEntity;
	sectorExperience?: IEntity;
	sequentialId: number;
	skills: ISkill[];
	yearsOfExperience?: number;
	expectedMonthSalary?: number;
	matchingScore?: number;
	profilePicture?: string;
	profileVideo?: string;
	gender?: ITranslatedEntity;
	highestEducation?: IEntity;
	cv: string;
	deleted: boolean;
	email?: string;
	isPasswordUpdated?: boolean;
}

export interface IProfileCV {
	_id: string;
	file: IProfileFileDetails;
	cvType: string;
	type: string;
}

export interface IProfileVideo {
	_id: string;
	file: IProfileFileDetails;
	sequentialId: number;
	thumbnail: string;
	type: string;
}

export interface IUseCurrentUserReturn {
	userFullData: IUserFullData | undefined;
	userLightData: IUserLightData | undefined;
	currentUserPermissions: string[];
	loading: boolean;
}

export interface IUserApiResponse {
	refresh_token: string;
	token: string;
	user: string;
}
export interface ICertificatesData {
	certificate: string;
	document: string;
	end_date: string;
	institute_name: string;
	start_date: string;
}
export interface ICertificateModalBase {
	certificateData: IUpdateCertificateData;
	setCertificateData: React.Dispatch<React.SetStateAction<IUpdateCertificateData>>;
	addCertificate: (data: ICertificatesData) => void;
	updateCertificate: UseFieldArrayUpdate<IUploadCvData, 'certificates'>;
	closeSubmitCertificateModal: () => void;
}
export interface ICertificateModalProps extends ICertificateModalBase {
	openSubmitCertificateModal: () => void;
	isSubmitCertificateModalOpened: boolean;
	handlerComponent: React.ReactElement;
}
export interface ICertificateModalReturn {
	addCertificateMethods: ReturnType<typeof useZodForm<ICertificatesData>>;
	handleSubmitCertificate: (data: ICertificatesData) => void;
	inputSchema: ReturnType<typeof addCertificatesSchema>;
}
export interface ICertificateCardProps {
	certificateItem: ICertificatesData;
	removeCertificate: () => void;
	handleUpdateCertificate: ({index, data}: {index: number; data: ICertificatesData}) => void;
	index: number;
}
export interface IUpdateCertificateData extends ICertificatesData {
	index: number;
}

export interface IUploadCvReturn {
	methods: UseFormReturn<IUploadCvData>;
	inputSchema: InputSchema[];
	onSubmit: (data: IUploadCvData) => void;
	error: Errors | null;
	closeSubmitCertificateModal: () => void;
	openSubmitCertificateModal: () => void;
	isSubmitCertificateModalOpened: boolean;
	addCertificate: UseFieldArrayAppend<IUploadCvData, 'certificates'>;
	removeCertificate: UseFieldArrayRemove;
	updateCertificate: UseFieldArrayUpdate<IUploadCvData, 'certificates'>;
	fields: FieldArrayWithId<IUploadCvData, 'certificates', 'id'>[];
	certificateData: IUpdateCertificateData;
	handleUpdateCertificate: ({index, data}: {index: number; data: ICertificatesData}) => void;
	setCertificateData: React.Dispatch<React.SetStateAction<IUpdateCertificateData>>;
	fileUploadFields: InputSchema[];
}
export interface IUploadCvData {
	first_name: string;
	last_name: string;
	nationality: string;
	highest_education: string;
	years_of_experience: string;
	mobile_number: string;
	email: string;
	profile_picture?: File;
	cvs: {
		file: File;
		default: boolean;
	}[];
	job_title: string;
	gender: string;
	cv_link: string;
	job_post: string;
	certificates: ICertificatesData[];
}

export interface IFieldCustomization {
	availability?: boolean;
	certificates?: boolean;
	current_city_of_residence?: boolean;
	current_country_of_residence?: boolean;
	current_salary?: boolean;
	cv?: boolean;
	date_of_birth?: boolean;
	email?: boolean;
	expected_monthly_salary?: boolean;
	first_name?: boolean;
	gender?: boolean;
	highest_education?: boolean;
	job_title?: boolean;
	last_name?: boolean;
	mobile_number?: boolean;
	nationality?: boolean;
	profile_picture?: boolean;
	sector_experience?: boolean;
	summary?: boolean;
	visa_expiry_date?: boolean;
	visa_status?: boolean;
	years_of_experience?: boolean;
}
export interface IUploadCvModalProps {
	jobPostId: string;
	agencyId: string;
	shouldShowCertificateSection: boolean;
	uploadCvHandlerComponent?: React.ReactNode;
	isUploadCvModalOpened: boolean;
	openUploadCvModal: () => void;
	closeUploadCvModal: () => void;
}
