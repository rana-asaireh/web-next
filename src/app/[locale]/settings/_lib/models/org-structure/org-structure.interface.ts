import {ITranslation, ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticResponse, InputSchema} from '@bloovo/web-core/ui';
import {TranslationValues} from 'next-intl';
import {FieldArrayWithId, UseFormReturn} from 'react-hook-form';
import {Dispatch, SetStateAction} from 'react';

export interface IOrganizationItemProps {
	organization?: IOrgStructure;
	activeStep?: string;
	allowClick?: boolean;
	clickableUntil?: number;
	showHeader?: boolean;
	onStepChange?: (stepIndex: number) => void;
}

export interface IOrgStructureResponse extends IElasticResponse {
	docs: IOrgStructure[];
}

export interface IOrgStructure {
	_id: string;
	name: string;
	deleted: boolean;
	levels: IOrgLevel[];
	logo: IOrgLogo;
	translations: ITranslation;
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
	hasPermission: ({requiredPermissions}: {requiredPermissions: string[]}) => boolean;
	isAllowedUserTypeToPerformAction: ({userTypes}: {userTypes: string[]}) => boolean;
	handleOrgStructureAction: ({actionType}: {actionType: string}) => Promise<void>;
	getModalTranslations: (key: string, values?: TranslationValues) => string;
}

export interface IUseOrgStructureActions {
	requiredPermissions: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	onClickEdit: (org: IOrgStructure) => void;
	onClickAddButton: () => void;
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
	translations: {
		AR: {name: string};
		EN: {name: string};
	};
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
