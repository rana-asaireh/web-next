import {IElasticResponse, ITranslations} from '@bloovo/web-core/ui';

export interface IExportableField {
	_id: string;
	name: string;
	order: number;
	is_exportable?: boolean;
	select: boolean;
	deleted: boolean;
	label: string;
	extra: boolean;
	is_visible?: boolean;
	translations: ITranslations;
	key?: string;
	disabled?: boolean;
	index?: number;
}

export interface IUseExportableFieldsReturn {
	includedList: IExportableField[];
	excludedList: IExportableField[];
	error: unknown;
	isLoadingFields: boolean;
	setIncludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	setExcludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	handleReorder: (newItems: IExportableField[], isIncluded?: boolean) => void;
}

export interface IExportableFieldsResponse extends IElasticResponse {
	docs: IExportableField[];
}

export interface IUseExportableFieldActionsReturn {
	moveToFirst: () => void;
	moveUp: () => void;
	moveDown: () => void;
	moveToLast: () => void;
}
