import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	IElasticResponse,
	IKbListCardItem,
	IKbListSecondaryCardActions,
	InputSchema,
	ITranslations
} from '@bloovo/web-core/ui';
import {AddLookupFormProps, EditLookupFormProps} from './lookups.type';
import {FieldValues} from 'react-hook-form';
import {Dispatch, ReactNode, SetStateAction} from 'react';

export interface ILookupPermissions {
	add?: string[];
	edit?: string[];
	deleteRestore?: string[];
}

export interface ILookupListActions {
	onClickDeleteButton: (args: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickEditButton: (args: {item: IKbListCardItem}) => void;
}

export interface ILookupListWrapperBase {
	searchParams: Record<string, string | string[]>;
	icon?: ReactNode;
	requiredPermissions?: ILookupPermissions;
	isDragList?: boolean;
	t: ITranslateFunction;
}

export interface IDropdownLookups extends IElasticResponse {
	docs: IKbListCardItem[] | IElasticHit[];
}

export interface IDropdownLookupListWrapper
	extends ILookupListWrapperBase,
		ILookupListActions {
	apiLink?: string;
	withAlphabetFilter?: boolean;
	onClickAddButton: () => void;
	onReorder?: (args: {
		newItems: IElasticHit[];
		originalItems: IElasticHit[];
	}) => void;
	ListComponent: React.ComponentType<IKbListSecondaryCardActions>;
	HintComponent?: React.ComponentType;
}

export interface IElasticHit extends IKbListCardItem {
	type: string;
	address?: string;
	show_on_map?: boolean;
	job_post_enabled?: boolean;
	job_seeker_enabled?: boolean;
	order?: number;
	email?: string;
	coordinator_phone_number?: string;
	coordinator_name?: string;
	cc_stakeholders?: string[];
}

export interface ILookupBase {
	name?: string;
	translations?: ITranslations;
	job_post?: string;
	job_seeker?: string;
}

export interface IFormattedLookupsFormPayload extends ILookupBase {
	[key: string]: unknown;
	name: string;
	employer: string;
}

export interface IUseDropdownValuesReturn {
	data?: IDropdownLookups;
	isLoading: boolean;
	error: unknown;
	queryString: string;
	lookupType?: string;
	lookupValue?: string;
	url: string;
	openAdd: boolean;
	openEdit: boolean;
	selectedItem: IElasticHit | IKbListCardItem | null;
	items: IElasticHit[];
	setOpenAdd: (val: boolean) => void;
	setOpenEdit: (val: boolean) => void;
	setSelectedItem: (item: IElasticHit | IKbListCardItem | null) => void;
	setItems: (items: IElasticHit[]) => void;
	handleReorder: (args: {
		newItems: IElasticHit[];
		originalItems: IElasticHit[];
	}) => Promise<void>;
	handleDelete: (args: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
}

export interface IDropdownItemProps {
	name?: string;
	requiredPermissions?: ILookupPermissions;
	isDragList?: boolean;
	withAlphabetFilter?: boolean;
	HintComponent?: React.ComponentType;
	AddFormComponent?: React.ComponentType<AddLookupFormProps>;
	EditFormComponent?: React.ComponentType<EditLookupFormProps>;
	ListComponent: React.ComponentType<IKbListSecondaryCardActions>;
	SubmitFormComponent: React.ComponentType<{schemaForm: InputSchema[]}>;
	formInputsSchema: (args: {t: ITranslateFunction}) => InputSchema[];
}

export interface ILookupModalDefaultProps {
	SubmitFormComponent: React.ComponentType<{schemaForm: InputSchema[]}>;
	close: () => void;
	t: ITranslateFunction;
	formInputsSchema: (args: {
		t: ITranslateFunction;
		lookupType: string;
	}) => InputSchema[];
	opened: boolean;
	item?: IElasticHit;
	lookupType?: string;
}

export interface IUseDropdownItemActionsReturn {
	addItem: (args: {fieldData: FieldValues}) => Promise<void>;
	editItem: (args: {id: string; fieldData: FieldValues}) => Promise<void>;
	deleteItem: (args: {id: string; restore: boolean}) => Promise<void>;
	loading: boolean;
	error: Error | null;
	url: string;
}

export interface IUseLookupListWrapperProps
	extends ILookupListWrapperBase,
		ILookupListActions {}

export interface IUseLookupListWrapperReturn {
	locale: string;
	queryString: string;
	data?: IDropdownLookups;
	url?: string;
	lookupType?: string;
	isLoading: boolean;
	lookupDocsList: IElasticHit[] | IKbListCardItem[];
	items: IElasticHit[] | IKbListCardItem[];
	setItems: Dispatch<SetStateAction<IElasticHit[]>>;
	buildSharedProps: (args: {
		item: IElasticHit | IKbListCardItem;
	}) => IKbListSecondaryCardActions;
}
