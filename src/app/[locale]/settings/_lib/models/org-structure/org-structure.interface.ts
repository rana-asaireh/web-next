import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem, InputSchema, ITranslations} from '@bloovo/web-core/ui';
import {TranslationValues} from 'next-intl';
import {FieldArrayWithId, UseFormReturn} from 'react-hook-form';
import {Dispatch, SetStateAction} from 'react';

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

export interface IOrgStructureActionsHookReturn {
	requiredPermissions: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	handleOrgStructureAction: ({actionType}: {actionType: string}) => Promise<void>;
	getModalTranslations: (key: string, values?: TranslationValues) => string;
}

export interface IUseOrgStructureActions {
	onClickEdit: (org: IOrgStructure) => void;
	onClickAddButton: () => void;
	onClickDownloadTemplateButton: () => void;
	onClickDownloadImportButton?: () => void;
}

export interface IOrgStructureBulkImportFormData {
	name: string;
	name_ar: string;
	file: File | Blob;
}

export interface IExcelRow {
	[key: number]: string | number | undefined;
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
	opened: boolean;
	isSubmitting: boolean;
	methods: UseFormReturn<IOrgStructureBulkImportFormData>;
	error: Errors | null;
	setOpened: (opened: boolean) => void;
	onSubmit: (values: IOrgStructureBulkImportFormData) => Promise<void>;
}

export interface IOrgStructureFormData {
	name: string;
	name_ar: string;
	orgLevelsCounter: number;
	levels: {name_en: string; name_ar: string}[];
	logo?: string;
}

export interface IOrgStructurePayload {
	name: string;
	orgLevelsCounter: number;
	levels: {name: string; order: number}[];
	logo: {logo: string; translations: {EN: string}};
	main: boolean;
	translations: ITranslations;
}

export interface IUseOrgStructureSubmittion {
	t: ITranslateFunction;
	methods: UseFormReturn<IOrgStructureFormData>;
	levelsCount: number;
	activeTab: string;
	levels: IOrgStructureFormData['levels'];
	fields: FieldArrayWithId<IOrgStructureFormData, 'levels', 'id'>[];
	activeStep: string | number;
	isLoading: boolean;
	error: Error | null;
	tabs: {label: string; value: string}[];
	nameEnSchema: InputSchema;
	nameArSchema: InputSchema;
	logoSchema: InputSchema;
	defaultLangAbbr: string | undefined;
	setActiveTab: Dispatch<SetStateAction<string>>;
	setActiveStep: Dispatch<SetStateAction<string | number>>;
	handleLevelsCountChange: ({type}: {type: 'increment' | 'decrement'}) => void;
	onSubmit: (data: IOrgStructureFormData) => Promise<void>;
}
