import {ITranslateFunction, ITranslation} from '@bloovo/web-core/models';
import {
	IElasticResponse,
	IKbListCardItem,
	IKbListSecondaryCardActions,
	InputSchema
} from '@bloovo/web-core/ui';
import {AddLookupFormProps, EditLookupFormProps} from './lookups.type';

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
	t: ITranslateFunction;
	onClickAddButton?: () => void;
	onClickDeleteButton?: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickEditButton?: ({item}: {item: IKbListCardItem}) => void;
	AddFormComponent?: React.ComponentType<AddLookupFormProps>;
	EditFormComponent?: React.ComponentType<EditLookupFormProps>;
	ListComponent: React.ComponentType<IKbListSecondaryCardActions>;
	SubmitForm: React.ComponentType<{schemaForm: InputSchema[]}>;
	formInputsSchema: ({t}: {t: ITranslateFunction}) => InputSchema[];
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

export interface ISource {
	address?: string;
	show_on_map?: boolean;
	name?: string;
	deleted?: boolean;
	job_post?: string;
	job_post_enabled?: boolean;
	job_seeker?: string;
	job_seeker_enabled?: boolean;
	translations?: ITranslation;
	[key: string]: string | boolean | ITranslation | undefined;
}

export interface ITotal {
	value: number;
	relation: string;
}

export interface IUseDropdownValuesReturn {
	data: {
		docs: IElasticHit[];
		page: number;
		limit: number;
		pages: number;
		totalDocs: number;
	};
	isLoading: boolean;
	error: unknown;
	queryString: string;
	dropdownType?: string;
	dropdownValue?: string;
	url: string;
	actionLoading: boolean;
	openAdd: boolean;
	openEdit: boolean;
	selectedItem: IElasticHit | IKbListCardItem | null;
	deleteItem: (args: {id: string; restore?: boolean}) => Promise<void>;
	setOpenAdd: (val: boolean) => void;
	setOpenEdit: (val: boolean) => void;
	setSelectedItem: (item: IElasticHit | null) => void;
}

export interface IDropdownItemProps {
	name?: string;
	requiredPermissions?: {
		add?: string[];
		edit?: string[];
		deleteRestore?: string[];
	};
	AddFormComponent?: React.ComponentType<AddLookupFormProps>;
	EditFormComponent?: React.ComponentType<EditLookupFormProps>;
	ListComponent: React.ComponentType<IKbListSecondaryCardActions>;
	SubmitForm: React.ComponentType<{schemaForm: InputSchema[]}>;
	formInputsSchema: ({t}: {t: ITranslateFunction}) => InputSchema[];
}

export interface ILookupModalDefaultProps {
	close: () => void;
	t: ITranslateFunction;
	formInputsSchema: ({t}: {t: ITranslateFunction}) => InputSchema[];
	SubmitFormComponent: React.ComponentType<{schemaForm: InputSchema[]}>;
	opened: boolean;
}
