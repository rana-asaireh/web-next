import type {Errors, ITranslationsEntity} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';
import type {ActionType} from '@core-adapter/_lib/model/form.type';

export interface ICurrencyLookupRow {
	_id: string;
	name?: string;
}

export interface ICurrencyExchangeSettings extends IKbListCardItem {
	created_at?: string;
	deleted?: boolean;
	from_currency: ITranslationsEntity;
	to_currency: ITranslationsEntity;
	exchange_rate: number;
}

export interface ICurrencyExchangeListResponse extends IElasticResponse {
	docs: ICurrencyExchangeSettings[];
}

export interface IUseCurrencyExchangeListReturn {
	data?: ICurrencyExchangeListResponse;
	isLoading: boolean;
	error?: Errors | null;
	queryString: string;
}

export interface ICurrencyExchangeFormValues {
	_id?: string;
	from_currency: string;
	to_currency: string;
	exchange_rate: number | string;
}

export interface ICurrencyExchangeActionType {
	actionType: Extract<ActionType, 'create' | 'update'>;
}

export interface ISubmitCurrencyExchangeArgs {
	actionType: ICurrencyExchangeActionType['actionType'];
	payload: ICurrencyExchangeFormValues;
	closeModal?: () => void;
	resetForm?: () => void;
}

export interface IUseCurrencyExchangeActionsReturn {
	isOpenCreateModal: boolean;
	openCreateModal: () => void;
	closeCreateModal: () => void;
	isOpenEditModal: boolean;
	handleEditClick: (item: ICurrencyExchangeSettings) => void;
	closeEditModal: () => void;
	editingItem?: ICurrencyExchangeSettings;
	isSubmitting: boolean;
	submitCurrencyExchange: (args: ISubmitCurrencyExchangeArgs) => Promise<void>;
	error: Errors | null;
	resetErrors: () => void;
}

export interface ICurrencyExchangeModalProps {
	actionType: ICurrencyExchangeActionType['actionType'];
	item?: ICurrencyExchangeSettings;
	opened: boolean;
	onClose: () => void;
}

export interface ICurrencyExchangeFormProps {
	methods: UseFormReturn<ICurrencyExchangeFormValues>;
	onSubmit: (values: ICurrencyExchangeFormValues) => Promise<void>;
	isEdit?: boolean;
}

export interface IUseCurrencyExchangeFormParams {
	initialValue?: ICurrencyExchangeSettings;
	actionType: ICurrencyExchangeActionType['actionType'];
	submitCurrencyExchange: (args: ISubmitCurrencyExchangeArgs) => Promise<void>;
	opened: boolean;
	onClose: () => void;
	resetErrors: () => void;
}

export interface IUseCurrencyExchangeFormReturn {
	methods: UseFormReturn<ICurrencyExchangeFormValues>;
	onSubmit: (values: ICurrencyExchangeFormValues) => Promise<void>;
	handleCloseModal: () => void;
}

export interface ICurrencyExchangeFormSchemaArgs {
	t: (key: string, values?: {[key: string]: string | number}) => string;
	isEdit: boolean;
	locale: string;
}
