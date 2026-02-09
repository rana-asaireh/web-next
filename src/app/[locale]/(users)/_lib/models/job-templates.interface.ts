import {IElasticResponse, IKbListCardItem, InputSchema} from '@bloovo/web-core/ui';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {Errors} from '@bloovo/web-core/models';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';

export interface IJobTemplatesInterfaceList extends IElasticResponse {
	docs: IJobTemplates[];
}
export interface IJobTemplates extends IKbListCardItem {
	title: string;
	deleted: boolean;
	created_by: {
		at: string;
	};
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
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: ActionsType}) => Promise<void>;
	isSubmittingJobTemplates: boolean;
}

export interface IJobTemplatesActionsProps {
	queryString?: string;
	closeModal?: () => void;
}
export interface IJobTemplatesActionsReturns {
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: ActionsType}) => Promise<void>;
	isSubmittingJobTemplates: boolean;
}
export interface IOrgItems {
	name: string;
	_id: string;
}
export interface IDownloadJobTemplatesForm {
	orgStructureId: string;
}
export interface IJobTemplatesHeaderReturns {
	isDownloadModalOpened: boolean;
	openDownloadModal: () => void;
	closeDownloadModal: () => void;
	onDownloadSubmit: ({orgStructureId}: IDownloadJobTemplatesForm) => void;
	isSubmitting: boolean;
	error: Error | null;
	methods: UseFormReturn<IJobTemplatesDownload>;
	onFileUpload: () => void;
	inputSchema: InputSchema;
	isImporting: boolean;
	isUploading: boolean;
	onFileUploadStart: ({key}: {key: string}) => void;
	onFileUploadEnd: ({key}: {key: string}) => void;
	isValidationModalOpened: boolean;
	validationErrorsMessage: string;
	closeValidationModal: () => void;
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
