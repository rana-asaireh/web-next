import {IElasticResponse, IKbListCardItem, InputSchema, ITranslations} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';
import {UseFormReturn} from 'react-hook-form';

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

/**
 * Base interface with common candidate fields
 */
export interface IBaseCandidateFields {
	first_name: string;
	last_name: string;
	email: string;
	mobile_number: string;
	job_title: string;
	gender: string;
	nationality: string;
	highest_education: string;
	years_of_experience: string;
	job_post: string;
	profile_picture: string;
}

/**
 * Bulk CV upload field mapping for Excel parsing
 */
export interface IBulkCVFieldsMap extends IBaseCandidateFields {
	sector_experience: string;
	current_country_of_residence: string;
	current_city_of_residence: string;
	cvs: string;
	date_of_birth: string;
	certificates: string;
	last_month_salary: string;
	expected_monthly_salary: string;
	availability: string;
	visa_status: string;
	visa_expiry_date: string;
	expected_monthly_salary_percentage_range: string;
	summary: string;
}

/**
 * Agency candidate field mapping for bulk upload
 */
export interface IAgencyCandidateFieldsMap extends IBaseCandidateFields {
	cv_link: string;
}

/**
 * Base interface with common candidate object fields (optional values)
 */
export interface IBaseCandidateObject {
	first_name?: string;
	last_name?: string;
	email?: string;
	mobile_number?: string;
	job_title?: string;
	gender?: string;
	nationality?: string;
	highest_education?: string;
	years_of_experience?: string;
	job_post?: string;
	profile_picture?: string;
}

/**
 * Bulk CV row data for validation
 */
export interface IBulkCVObject extends IBaseCandidateObject {
	sector_experience?: string;
	current_country_of_residence?: string;
	current_city_of_residence?: string;
	cvs?: string[];
	cv_link?: string[];
	date_of_birth?: string;
	certificates?: string[];
	last_month_salary?: string;
	expected_monthly_salary?: string;
	availability?: string;
	visa_status?: string;
	visa_expiry_date?: string;
	expected_monthly_salary_percentage_range?: string;
	summary?: string;
}
