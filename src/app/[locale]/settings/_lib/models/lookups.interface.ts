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

export interface IDropdownLookups extends IElasticResponse {
	docs: IKbListCardItem[];
}
export interface IDropdownLookupListWrapper {
	searchParams: Record<string, string | string[]>;
	apiLink?: string;
	icon?: React.ReactNode;
	requiredPermissions?: {
		add?: string[];
		edit?: string[];
		deleteRestore?: string[];
	};
	isDragList?: boolean;
	t: ITranslateFunction;
	onClickAddButton: () => void;
	onClickDeleteButton: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onReorder?: ({
		newItems,
		originalItems
	}: {
		newItems: IElasticHit[];
		originalItems: IElasticHit[];
	}) => void;
	ListComponent: React.ComponentType<IKbListSecondaryCardActions>;
}

export interface ILookupsDropdownsData {
	hits: IElasticHits;
}

export interface IElasticHits {
	hits: IElasticHit[];
	total: ITotal;
}

export interface IElasticHit extends IKbListCardItem {
	type: string;
	_source: ISource;
}

export interface ILookupBase {
	name?: string;
	translations?: ITranslations;
	job_post?: string;
	job_seeker?: string;
}

export interface ISource extends ILookupBase {
	address?: string;
	show_on_map?: boolean;
	deleted?: boolean;
	job_post_enabled?: boolean;
	job_seeker_enabled?: boolean;
	[key: string]: string | boolean | ITranslations | undefined;
}

export interface IFormattedLookupsFormPayload extends ILookupBase {
	[key: string]: unknown;
	name: string;
	translations: ITranslations;
	job_post: string;
	job_seeker: string;
	employer: string;
}

export interface ITotal {
	value: number;
	relation: string;
}

export interface IFormattedElastic {
	docs: IElasticHit[];
	page: number;
	limit: number;
	pages: number;
	totalDocs: number;
}

export interface IUseDropdownValuesReturn {
	data: IFormattedElastic;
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
	handleReorder: ({
		newItems,
		originalItems
	}: {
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
	requiredPermissions?: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	isDragList?: boolean;
	AddFormComponent?: React.ComponentType<AddLookupFormProps>;
	EditFormComponent?: React.ComponentType<EditLookupFormProps>;
	ListComponent: React.ComponentType<IKbListSecondaryCardActions>;
	SubmitForm: React.ComponentType<{schemaForm: InputSchema[]}>;
	formInputsSchema: ({t}: {t: ITranslateFunction}) => InputSchema[];
}

export interface ILookupModalDefaultProps {
	close: () => void;
	t: ITranslateFunction;
	formInputsSchema: ({
		t,
		lookupType
	}: {
		t: ITranslateFunction;
		lookupType: string;
	}) => InputSchema[];
	SubmitFormComponent: React.ComponentType<{schemaForm: InputSchema[]}>;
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

export interface IUseLookupListWrapperProps {
	searchParams: Record<string, string | string[]>;
	icon?: ReactNode;
	requiredPermissions?: {
		add?: string[];
		edit?: string[];
		deleteRestore?: string[];
	};
	isDragList?: boolean;
	t: ITranslateFunction;
	onClickEditButton: (args: {item: IKbListCardItem}) => void;
	onClickDeleteButton: (args: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
}

export interface IUseLookupListWrapperReturn {
	locale: string;
	queryString: string;
	data: IFormattedElastic;
	url?: string;
	lookupType?: string;
	isLoading: boolean;
	lookupDocsList: IElasticHit[];
	items: IElasticHit[];
	setItems: Dispatch<SetStateAction<IElasticHit[]>>;
	buildSharedProps: ({
		item
	}: {
		item: IElasticHit;
	}) => IKbListSecondaryCardActions;
}
