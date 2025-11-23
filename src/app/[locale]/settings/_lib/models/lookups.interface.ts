import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	IElasticResponse,
	IKbListCardItem,
	IKbListSecondaryCardActions,
	InputSchema,
	ITranslations
} from '@bloovo/web-core/ui';
import {
	AddLookupFormProps,
	EditLookupFormProps,
	LookupsType,
	LookupsValues
} from './lookups.type';
import {FieldValues, UseFormReset} from 'react-hook-form';
import {Dispatch, ReactNode, SetStateAction} from 'react';
import {USER_TYPE} from '@users/_lib/models/user.enum';

export interface IBaseLookup {
	_id: string;
	job_post: string;
	job_post_enabled: boolean;
	job_seeker: string;
	job_seeker_enabled: boolean;
	translations: ITranslations;
	deleted?: boolean;
	order?: number;
	name?: string;
}

export interface ILookupPayload<T = IBaseLookup> extends IElasticResponse {
	docs: T[];
}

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
	listOrder?: string;
	withActions?: boolean;
	withBorder?: boolean;
	withTooltip?: boolean;
	t: ITranslateFunction;
}

export interface ILookups extends IElasticResponse {
	docs: ILookup[];
}

export interface ILookupListWrapperProps
	extends ILookupListWrapperBase,
		ILookupListActions {
	title?: string;
	apiLink?: string;
	items?: ILookup[];
	isLoading?: boolean;
	pages?: number;
	page?: number;
	background?: string;
	customPageKey?: string;
	customSearchKey?: string;
	customStatusKey?: string;
	withCreateButton?: boolean;
	span?: number;
	selectedItem?: ILookup | null;
	onItemClick?: (item: ILookup) => void;
	onClickAddButton: () => void;
	onReorder?: (args: {newItems: ILookup[]; originalItems: ILookup[]}) => void;
	setCreateModalTitle?: Dispatch<SetStateAction<string>>;
	ListItemComponent?: React.ComponentType<
		IKbListSecondaryCardActions & {selected?: boolean}
	>;
}

export interface ILookup extends IKbListCardItem {
	icon?: string;
	address?: string;
	show_on_map?: boolean;
	job_post_enabled?: boolean;
	job_seeker_enabled?: boolean;
	order?: number;
	email?: string;
	coordinator_phone_number?: string;
	coordinator_name?: string;
	cc_stakeholders?: string[];
	deleted?: boolean;
	country_id?: string;
	nationality_translations?: ITranslations;
}

export interface IFormattedLookupsFormPayload extends Partial<IBaseLookup> {
	[key: string]: unknown;
	name: string;
	employer: string;
}

export interface IUseLookupValuesReturn {
	lookupsData?: ILookups;
	lookupsLoading: boolean;
	LookupsError: unknown;
	queryString: string;
	lookupType?: LookupsType;
	lookupValue?: LookupsValues;
	url: string;
	isAddLookupModalShown: boolean;
	isEditLookupModalShown: boolean;
	selectedItem: ILookup | IKbListCardItem | null;
	draggableItems: ILookup[];
	setShowAddLookupModal: (val: boolean) => void;
	setShowEditLookupModal: (val: boolean) => void;
	setSelectedItem: (item: ILookup | IKbListCardItem | null) => void;
	setDraggableItems: (items: ILookup[]) => void;
	handleReorder: (args: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}) => Promise<void>;
	handleDelete: (args: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
}

export interface ILookupItemProps {
	AddLookupFormComponent?: React.ComponentType<AddLookupFormProps>;
	EditLookupFormComponent?: React.ComponentType<EditLookupFormProps>;
	LookupListComponentWrapper: React.ComponentType<ILookupListWrapperProps>;
	SubmitLookupFormComponent: React.ComponentType<{schemaForm: InputSchema[]}>;
	formInputsSchema: (args: ILookupItemSchemaProps) => InputSchema[];
	translationKey?: string;
	listOrder?: string;
	permissionsKey?: string;
}

export interface ILookupModalDefaultProps {
	SubmitLookupFormComponent: React.ComponentType<{schemaForm: InputSchema[]}>;
	close: () => void;
	t: ITranslateFunction;
	formInputsSchema: (args: {
		t: ITranslateFunction;
		lookupType: LookupsType;
		ccStackholdersOptions?: string[];
	}) => InputSchema[];
	opened: boolean;
	item?: ILookup;
	lookupType?: LookupsType;
	title?: string;
	modalHeaderTranslationKey?: string;
	normalizeLookupValue?: LookupsValues;
	selectedItemId?: string;
}

export interface IUseLookupItemActionsReturn {
	addItem: (args: {fieldData: FieldValues}) => Promise<void>;
	editItem: (args: {id: string; fieldData: FieldValues}) => Promise<void>;
	deleteItem: (args: {id: string; restore: boolean}) => Promise<void>;
	loading: boolean;
	error: Error | null;
}

export interface IUseLookupListWrapperProps
	extends ILookupListWrapperBase,
		ILookupListActions {}

export interface IUseLookupListWrapperReturn {
	locale: string;
	queryString: string;
	data?: ILookups;
	url: string;
	lookupType?: LookupsType;
	lookupValue?: LookupsValues;
	isLoading: boolean;
	lookupDocsList: ILookup[] | IKbListCardItem[];
	items: ILookup[] | IKbListCardItem[];
	setItems: Dispatch<SetStateAction<ILookup[]>>;
	buildLookupItemSchema: (args: {
		item: ILookup | IKbListCardItem;
	}) => IKbListSecondaryCardActions;
}
export interface IUseCustomLookupListWrapperReturn
	extends Omit<
		IUseLookupListWrapperReturn,
		'items' | 'setItems' | 'isLoading' | 'lookupDocsList'
	> {
	_?: unknown;
}
export interface IUseCountryDependentLookupsReturn {
	countries: ILookup[];
	countriesLoading: boolean;
	countriesError: unknown;
	countriesPages?: number;
	countriesPage?: number;
	leftTitle: string;
	dependentDocs: ILookup[];
	dependentLoading: boolean;
	dependentPages?: number;
	dependentPage?: number;
	rightTitle: string;
	selectedCountry: {item: ILookup | null};
	queryString: string;
	selectedLookupValue: LookupsValues | null;
	setSelectedLookupValue: (value: LookupsValues | null) => void;
	onSelectCountry: ({item}: {item: ILookup}) => void;
}
export interface ILookupSharedProps {
	searchParams?: Record<string, string | string[]>;
	customPageKey?: string;
	customSearchKey?: string;
	customStatusKey?: string;
}
export interface ICountriesLookupWrapperProps extends ILookupSharedProps {
	searchParams: Record<string, string | string[]>;
	lookupValue: LookupsValues;
	dependentMode: string;
	withActions?: boolean;
	title?: string;
}
export interface ILookupsSecondaryHeaderProps {
	title: string;
	revalidateApiKey: string;
	customSearchKey?: string;
	customStatusKey?: string;
	withCreateButton?: boolean;
	requiredPermissions?: ILookupPermissions;
	onClickAddButton?: () => void;
	t: ITranslateFunction;
}
export interface IUseCountryDependentLookupsProps extends ILookupSharedProps {
	searchParams: Record<string, string | string[]>;
	dependentMode: string;
	t: ITranslateFunction;
}
export interface IUseLookupValuesActionsProps {
	item?: ILookup;
	schema?: InputSchema[];
	normalizeValue?: LookupsValues;
	t: ITranslateFunction;
	close?: () => void;
	reset?: UseFormReset<FieldValues>;
}
export interface ISharedLookupItemProps {
	item: ILookup;
	icon?: ReactNode;
	iconImageSrc?: string;
	title?: string;
	requiredPermissions: {
		edit: string[];
		deleteRestore: string[];
		add: string[];
	};
	withTooltip?: boolean;
	allowedUserTypes: USER_TYPE[];
}
export interface IDraggableLookupsListProps {
	isLoading: boolean;
	items: ILookup[];
	lookupDocsList: ILookup[];
	buildLookupItemSchema: (params: {
		item: ILookup;
	}) => IKbListSecondaryCardActions;
	onHandleReorder: ({
		newItems,
		originalItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}) => void;
}
export interface ILookupItemSchemaProps {
	t: ITranslateFunction;
	lookupType: LookupsType;
	hint?: string;
}
export interface ILookupItemSharedProps {
	item: ILookup;
	lookupType: LookupsType;
	lookupValue?: LookupsValues;
	locale: string;
	icon?: ReactNode;
	withTooltip?: boolean;
	requiredPermissions?: {
		edit?: string[];
		deleteRestore?: string[];
		add?: string[];
	};
	t?: ITranslateFunction;
}
export interface IDependentLookupUrlGeneratingProps {
	selectedId?: string;
	dependentMode: string;
	lookupType: string;
	queryString?: string;
	customPageKey?: string;
	customSearchKey?: string;
	customStatusKey?: string;
}
export interface IUseLookupDraggableItemsReturn {
	draggableItems: ILookup[];
	setDraggableItems: Dispatch<SetStateAction<ILookup[]>>;
	handleReorder: ({
		newItems,
		originalItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}) => Promise<void>;
}
