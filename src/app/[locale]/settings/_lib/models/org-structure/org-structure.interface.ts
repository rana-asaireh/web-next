import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem, InputSchema, ITranslations, IKbTab} from '@bloovo/web-core/ui';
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
	name: string;
}

export interface IOrgLogo {
	logo: string;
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
	name: string;
	name_ar: string;
	orgLevelsCounter: number;
	levels: {name_en: string; name_ar: string}[];
	logo?: string;
	logo_ar?: string;
}

export interface IOrgStructurePayload {
	name: string;
	orgLevelsCounter: number;
	levels: {name: string; order: number}[];
	logo: {logo: string; translations: {EN: string; AR: string}};
	main: boolean;
	translations: ITranslations;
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
	error: Error | null;
	languages: IKbTab[];
	nameEnSchema: InputSchema;
	nameArSchema: InputSchema;
	logoSchema: InputSchema;
	logoArSchema: InputSchema;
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
}
