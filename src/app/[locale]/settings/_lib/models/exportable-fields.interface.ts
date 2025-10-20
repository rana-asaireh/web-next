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
	isLoadingFields: boolean;
	fieldsError: unknown;
}

export interface IExportableFieldsResponse extends IElasticResponse {
	docs: IExportableField[];
}
