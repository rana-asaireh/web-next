import {IElasticResponse, IKbListCardItem, InputSchema, ITranslations} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';
import {UseFormReturn} from 'react-hook-form';

export interface ISharedJob extends Omit<IKbListCardItem, 'job_post'> {
	search_field: string;
	created_at: string;
	cvs_uploaded: number;
	job_post: {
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
	};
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
export interface IImportBulkCvProps {
	jobPostId?: string;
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
}
export interface IUploadCvReturn {
	methods: UseFormReturn<IUploadCvData>;
	inputSchema: InputSchema[];
	onSubmit: (data: IUploadCvData) => void;
	isUploadCvModalOpened: boolean;
	openUploadCvModal: () => void;
	closeUploadCvModal: () => void;
	error: Errors | null;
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
