import {IElasticResponse, IKbListCardItem, IKbTab, InputSchema, ITranslations} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';
import {
	FieldArrayWithId,
	UseFieldArrayAppend,
	UseFieldArrayRemove,
	UseFieldArrayUpdate,
	UseFormReturn
} from 'react-hook-form';
import React from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {addCertificatesSchema} from '@agency/_lib/utils/agency-shared-jobs.schema';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {IAgency, IAgencyDetailsStatistics} from '@agency/_lib/models/agency.interface';

export interface IJobPost {
	_id: string;
	job_post_number: string;
	basic_details: {
		number_of_vacancies: number;
		org_structure: {
			name: string;
		};
		title: string;
	};
	extra_details: {
		job_city: {
			translations: ITranslations;
		}[];
		job_country: {
			translations: ITranslations;
		};
	};
}
export interface ISharedJob extends Omit<IKbListCardItem, 'job_post'> {
	search_field: string;
	created_at: string;
	cvs_uploaded: number;
	job_post: IJobPost;
	agency: {
		_id: string;
	};
}
export interface ISharedJobsList extends IElasticResponse {
	docs: ISharedJob[];
}
export interface ISharedJobsReturn {
	isLoading: boolean;
	sharedJobsData?: ISharedJobsList;
	sharedJobsError?: Errors | null;
	downloadBulkCvTemplate: () => Promise<void>;
	isDownloadingSharedJobsTemplate: boolean;
}

export interface IUseImportBulkCvReturn {
	methods: UseFormReturn<IBulkCvData>;
	inputSchema: InputSchema;
	onFileUploadStart: ({key}: {key: string}) => void;
	onFileUploadEnd: ({key}: {key: string}) => void;
	onFileUpload: (values: {import_file: File}) => Promise<void>;
	error: Errors | null;
	isImportModalOpened: boolean;
	openImportModal: () => void;
	closeImportModal: () => void;
	isValidating: boolean;
}

export interface IBulkCvData {
	import_file: File;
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
export interface ICertificatesData {
	certificate: string;
	document: string;
	end_date: string;
	institute_name: string;
	start_date: string;
}
export interface IUpdateCertificateData extends ICertificatesData {
	index: number;
}
export interface ICertificateModalBase {
	certificateData: IUpdateCertificateData;
	setCertificateData: React.Dispatch<React.SetStateAction<IUpdateCertificateData>>;
	addCertificate: (data: ICertificatesData) => void;
	updateCertificate: UseFieldArrayUpdate<IUploadCvData, 'certificates'>;
	closeAddCertificateModal: () => void;
}
export interface ICertificateModalProps extends ICertificateModalBase {
	openAddCertificateModal: () => void;
	isAddCertificateModalOpened: boolean;
}
export interface ICertificateModalReturn {
	addCertificateMethods: ReturnType<typeof useZodForm<ICertificatesData>>;
	handleAddCertificate: (data: ICertificatesData) => void;
	inputSchema: ReturnType<typeof addCertificatesSchema>;
}
export interface IUploadCvReturn {
	methods: UseFormReturn<IUploadCvData>;
	inputSchema: InputSchema[];
	onSubmit: (data: IUploadCvData) => void;
	isUploadCvModalOpened: boolean;
	openUploadCvModal: () => void;
	closeUploadCvModal: () => void;
	error: Errors | null;
	closeAddCertificateModal: () => void;
	openAddCertificateModal: () => void;
	isAddCertificateModalOpened: boolean;
	addCertificate: UseFieldArrayAppend<IUploadCvData, 'certificates'>;
	removeCertificate: UseFieldArrayRemove;
	updateCertificate: UseFieldArrayUpdate<IUploadCvData, 'certificates'>;
	fields: FieldArrayWithId<IUploadCvData, 'certificates', 'id'>[];
	certificateData: IUpdateCertificateData;
	handleUpdateCertificate: ({index, data}: {index: number; data: ICertificatesData}) => void;
	setCertificateData: React.Dispatch<React.SetStateAction<IUpdateCertificateData>>;
	fileUploadFields: InputSchema[];
}

/**
 * Bulk CV upload field mapping for Excel parsing
 */
export interface IBulkCVFieldsMap {
	first_name: string;
	last_name: string;
	email: string;
	mobile_number: string;
	job_title: string;
	sector_experience: string;
	current_country_of_residence: string;
	current_city_of_residence: string;
	gender: string;
	profile_picture: string;
	cvs: string;
	date_of_birth: string;
	nationality: string;
	highest_education: string;
	certificates: string;
	years_of_experience: string;
	last_month_salary: string;
	expected_monthly_salary: string;
	availability: string;
	visa_status: string;
	visa_expiry_date: string;
	job_post: string;
	expected_monthly_salary_percentage_range: string;
	summary: string;
}

/**
 * Agency candidate field mapping for bulk upload
 */
export interface IAgencyCandidateFieldsMap {
	first_name: string;
	last_name: string;
	email: string;
	mobile_number: string;
	job_title: string;
	gender: string;
	cv_link: string;
	nationality: string;
	highest_education: string;
	years_of_experience: string;
	job_post: string;
	profile_picture: string;
}

/**
 * Bulk CV row data for validation
 */
export interface IBulkCVObject {
	first_name?: string;
	last_name?: string;
	email?: string;
	mobile_number?: string;
	job_title?: string;
	sector_experience?: string;
	current_country_of_residence?: string;
	current_city_of_residence?: string;
	gender?: string;
	profile_picture?: string;
	cvs?: string[];
	cv_link?: string[];
	date_of_birth?: string;
	nationality?: string;
	highest_education?: string;
	certificates?: string[];
	years_of_experience?: string;
	last_month_salary?: string;
	expected_monthly_salary?: string;
	availability?: string;
	visa_status?: string;
	visa_expiry_date?: string;
	job_post?: string;
	expected_monthly_salary_percentage_range?: string;
	summary?: string;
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
export interface ICertificateCardProps {
	certificateItem: ICertificatesData;
	removeCertificate: () => void;
	handleUpdateCertificate: ({index, data}: {index: number; data: ICertificatesData}) => void;
	index: number;
}
export interface IAgencySharedJobsDetailsReturn {
	agency: IAgency | null;
	handleChangeTab: ({value}: {value: string}) => void;
	agencyTabs: IKbTab[];
	statistics?: IAgencyDetailsStatistics | null;
}
export interface IAgencySharedJobsDetailsProps {
	agencyId: string;
	router: AppRouterInstance;
}
