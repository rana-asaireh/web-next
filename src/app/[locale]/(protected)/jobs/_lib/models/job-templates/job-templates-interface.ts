import {IElasticResponse, IKbListCardItem, IKbTab, ITranslations, InputSchema} from '@bloovo/web-core/ui';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {Errors} from '@bloovo/web-core/models';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

export interface IJobTemplatesInterfaceList extends IElasticResponse {
	docs: IJobTemplates[];
}

export interface IJobTemplateCommon {
	title: string;
	job_code: string;
	years_of_experience_from?: number | null;
	years_of_experience_to?: number | null;
	org_structure?: string;
	translations?: {
		[key: string]: {
			job_title?: string;
			job_description?: string;
			job_requirements?: string;
		};
	};
}

export interface IJobTemplates extends Omit<IKbListCardItem, 'translations'>, IJobTemplateCommon {
	job_title: string;
	job_description?: string;
	job_requirements?: string;
	sector?: IBaseLookup;
	functional_area?: IBaseLookup;
	minimum_education?: IBaseLookup;
	skills?: IBaseLookup[];
	languages?: IJobTemplateLanguage[];
	salary_scale_units?: {_id: string; level: {_id: string}}[];
	org_structure_units?: string[];
	hiring_managers?: ILevelAdmins[];
	approvers?: ILevelAdmins[];
	business_partners?: ILevelAdmins[];
	recruiters?: IUserData[];
	deleted: boolean;
	created_by: {
		_id: string;
		name: string;
		at: string;
	};
}

// Form values structure
export interface IJobTemplateFormValues extends IJobTemplateCommon {
	_id?: string;
	sector?: string;
	functional_area?: string;
	minimum_education?: string;
	skills?: string[];
	languages?: {language: string; level: string}[];
	salary_scale_units?: Record<string, string>;
	org_structure_units?: Record<string, string>;
	hiring_managers?: Record<string, string[]>;
	approvers?: Record<string, string[]>;
	business_partners?: Record<string, string[]>;
	recruiters?: string[];
}

export interface IJobTemplateLanguage {
	job_post: string;
	level: string;
	_id: string;
	translations: ITranslations;
}
export interface ILevelAdmins {
	unit_id: string;
	admins: {_id: string}[];
}

export interface IJobTemplatesReturns {
	jobTemplatesData?: IJobTemplatesInterfaceList;
	isLoading: boolean;
	jobTemplatesError: Errors | null;
	jobTemplatesRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	onClickEditButton: ({jobTemplateId}: {jobTemplateId: string}) => void;
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: ActionType}) => Promise<void>;
	isSubmittingJobTemplates: boolean;
}

export interface IJobTemplatesActionsProps {
	queryString?: string;
	closeModal?: () => void;
}
export interface IJobTemplatesActionsReturns {
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: ActionType}) => Promise<void>;
	isSubmittingJobTemplates: boolean;
}
export interface IUseJobTemplatesDataReturn {
	salaryScaleLevels: IDependentDropdownsItem[];
	jobTemplateData?: IJobTemplateFormValues;
	languageTabs: IKbTab[];
	defaultLanguage: string;
	isLoading?: boolean;
	jobCodeSuggestion?: number;
}

// Form hook return type
export interface IUseJobTemplatesFormReturn {
	form: UseFormReturn<IJobTemplateFormValues>;
	isSubmitting: boolean;
	onSubmit: (data: IJobTemplateFormValues) => Promise<void>;
}
export interface IJobTemplatesFormProps extends Omit<IUseJobTemplatesDataReturn, 'isLoading'> {}
export interface IOrgItems {
	name: string;
	_id: string;
}
export interface IDownloadJobTemplatesForm {
	orgStructureId: string;
}

export interface IJobTemplatesDownloadModalReturns {
	openDownloadModal: () => void;
	methods: UseFormReturn<IDownloadJobTemplatesForm>;
	inputSchema: InputSchema;
	closeDownloadModal: () => void;
	isDownloadModalOpened: boolean;
	onSubmit: ({orgStructureId}: IDownloadJobTemplatesForm) => void;
	error: Error | null;
}
export interface IJobTemplatesDownload {
	import_file: File;
}
export interface IExcelOrgStructureAdminsUnit {
	unit_id: string;
	admins: string[];
}

export interface IBulkJobTemplateObject {
	title?: string;
	functional_area?: string;
	sector?: string;
	minimum_education?: string;
	languages?: string[];
	skills?: string[];
	approvers?: IExcelOrgStructureAdminsUnit[];
	hiring_managers?: IExcelOrgStructureAdminsUnit[];
	business_partners?: IExcelOrgStructureAdminsUnit[];
	years_of_experience_from?: string;
	years_of_experience_to?: string;
	org_structure?: string;
	salary_scale_units?: string[];
	org_structure_units?: string[];
	job_requirements?: string;
	job_description?: string;
	job_code?: string;
	job_title?: string;
	translations?: Record<string, {job_description?: string; job_requirements?: string; job_title?: string}>;
}

export interface IJobTemplatesImportReturns {
	onFileUpload: (values: IJobTemplatesDownload) => Promise<void>;
	validationErrorsMessage: string[];
	setValidationErrorsMessage: React.Dispatch<React.SetStateAction<string[]>>;
	isUploading: boolean;
	handleFileUploadStart: ({key}: {key: string}) => void;
	onFileUploadEnd: ({key}: {key: string}) => void;
	methods: ReturnType<typeof useZodForm<IJobTemplatesDownload>>;
	inputSchema: InputSchema;
}
export interface IJobTemplatesError {
	errors?: Array<{error: {message?: string; row?: number}}> | string[];
}
