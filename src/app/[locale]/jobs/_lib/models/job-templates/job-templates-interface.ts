import {IElasticResponse, IKbListCardItem, IKbTab, ITranslations} from '@bloovo/web-core/ui';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {Errors} from '@bloovo/web-core/models';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {ActionsType} from '@core-adapter/_lib/model/form.type';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';
import {IUserData} from '@users/_lib/models/user-data.interface';

export interface IJobTemplatesInterfaceList extends IElasticResponse {
	docs: IJobTemplates[];
}
export interface IJobTemplates extends Omit<IKbListCardItem, 'translations'> {
	title: string;
	job_code: string;
	job_title: string;
	job_description?: string;
	job_requirements?: string;
	sector?: IBaseLookup;
	functional_area?: IBaseLookup;
	minimum_education?: IBaseLookup;
	skills?: IBaseLookup[];
	years_of_experience_from?: number;
	years_of_experience_to?: number;
	languages?: IJobTemplateLanguage[];
	salary_scale_units?: {_id: string; level: {_id: string}}[];
	org_structure?: string;
	org_structure_units?: string[];
	hiring_managers?: ILevelAdmins[];
	approvers?: ILevelAdmins[];
	business_partners?: ILevelAdmins[];
	recruiters?: IUserData[];
	deleted: boolean;
	translations?: {
		[key: string]: {
			job_title?: string;
			job_description?: string;
			job_requirements?: string;
		};
	};
	created_by?: {
		_id: string;
		name: string;
		at: string;
	};
}

// Form values structure
export interface IJobTemplateFormValues {
	_id?: string;
	title: string;
	job_code: string;
	sector?: string;
	functional_area?: string;
	minimum_education?: string;
	skills?: string[];
	years_of_experience_from?: number | null;
	years_of_experience_to?: number | null;
	languages?: {language: string; level: string}[];
	org_structure?: string;
	org_structure_units?: Record<string, string>;
	salary_scale_units?: Record<string, string>;
	hiring_managers?: Record<string, string[]>;
	approvers?: Record<string, string[]>;
	business_partners?: Record<string, string[]>;
	recruiters?: string[];
	translations?: {
		[key: string]: {
			job_title?: string;
			job_description?: string;
			job_requirements?: string;
		};
	};
}

export interface IJobTemplateLanguage {
	job_post: string;
	level: string;
	_id: string;
	translations: ITranslations;
}

export interface IOrgStructureUnit {
	_id: string;
	name: string;
	parent?: string;
	translations?: ITranslations;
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
	handleCreateDoc: () => void;
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: 'delete' | 'restore'}) => Promise<void>;
	isSubmittingJobTemplates: boolean;
}

export interface IJobTemplatesActionsProps {
	closeModal?: () => void;
}
export interface IJobTemplatesActionsReturns {
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: ActionsType}) => Promise<void>;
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
