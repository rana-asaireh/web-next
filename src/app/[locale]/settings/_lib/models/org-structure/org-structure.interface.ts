import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem, InputSchema, IKbTab} from '@bloovo/web-core/ui';
import {TranslationValues} from 'next-intl';
import {FieldArrayWithId, UseFormReturn} from 'react-hook-form';
import {Dispatch, SetStateAction} from 'react';
import {OrgStructureActionType} from './org-structure.type';

export interface IOrganizationItemProps {
	organization?: IOrgStructure;
	activeStep?: string;
	allowClick?: boolean;
	clickableUntil?: number;
	onStepChange?: (stepIndex: number) => void;
}

export interface IOrgStructureResponse extends IElasticResponse {
	docs: IOrgStructure[];
}

export interface IOrgStructure extends IKbListCardItem {
	_id: string;
	deleted: boolean;
	levels: IOrgLevel[];
	logo: IOrgLogo;
}

export interface IOrgLevel {
	_id: string;
	name: string;
	translations?: Record<string, {name: string}>;
}

export interface IOrgLogo {
	logo: string;
	translations?: Record<string, string>;
}

export interface IOrgStructureItemActionsProps {
	org: IOrgStructure;
	deleted: boolean;
}

export interface IUseOrgStructureActions {
	isDownloadingOrganizationSettingsTemplate: boolean;
	onClickEdit: (org: IOrgStructure) => void;
	onClickAddButton: () => void;
	onClickDownloadTemplateButton: () => void;
}

export interface IOrgStructureBulkImportFormData {
	org_name: {
		name: string;
		name_ar: string;
	};
	file: string;
}

export interface IOrgImportUnit {
	name: string;
	translation: {
		EN: string;
		AR: string;
	};
}

export interface IOrgStructureBulkImportPayload {
	org_name: {
		name: string;
		translation: {
			EN: string;
			AR: string;
		};
	};
	rows: (string[] | IOrgImportUnit[])[];
}

export interface IUseOrgStructureImport {
	isSubmitting: boolean;
	methods: UseFormReturn<IOrgStructureBulkImportFormData>;
	error: Errors | null;
	resetErrors: () => void;
	onSubmit: (values: IOrgStructureBulkImportFormData) => Promise<void>;
}

export interface IOrgStructureFormData {
	translations: Record<string, {name: string}>;
	logoTranslations: Record<string, string>;
	orgLevelsCounter: number;
	levels: {translations: Record<string, {name: string}>}[];
}

export interface IOrgStructurePayload {
	name: string;
	orgLevelsCounter: number;
	levels: {name: string; order: number; translations: Record<string, {name: string}>}[];
	logo: {logo: string; translations: Record<string, string>};
	main: boolean;
	translations: Record<string, {name: string}>;
}

export interface IUseOrgStructureActionsReturn {
	t: ITranslateFunction;
	methods: UseFormReturn<IOrgStructureFormData>;
	levelsCount: number;
	activeTab: string;
	levels: IOrgStructureFormData['levels'];
	fields: FieldArrayWithId<IOrgStructureFormData, 'levels', 'id'>[];
	activeStep: string | number;
	isLoading: boolean;
	isUploading: boolean;
	error: Error | null;
	languages: IKbTab[];
	nameSchema: InputSchema;
	logoSchema: InputSchema;
	defaultLangAbbr: string | undefined;
	setActiveTab: Dispatch<SetStateAction<string>>;
	setActiveStep: Dispatch<SetStateAction<string | number>>;
	handleIncrement: () => void;
	handleDecrement: () => void;
	onSubmit: (data: IOrgStructureFormData) => Promise<void>;
	requiredPermissions: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	handleOrgStructureAction: ({actionType}: {actionType: OrgStructureActionType}) => Promise<void>;
	getModalTranslations: (key: string, values?: TranslationValues) => string;
	onFileUploadStart: ({key}: {key: string}) => void;
	onFileUploadEnd: ({key}: {key: string}) => void;
}
