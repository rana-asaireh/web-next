import type {ITranslatedEntity} from '@bloovo/web-core/models';

export interface ICurrencyExchangeSettings {
	_id: string;
	created_at?: string;
	deleted?: boolean;
	from_currency: ITranslatedEntity;
	to_currency: ITranslatedEntity;
	exchange_rate: number;
}

export interface ICurrencyExchangeListResponse {
	docs: ICurrencyExchangeSettings[];
	page?: number;
	totalDocs?: number;
	limit?: number;
	totalPages?: number;
}

export interface ICurrencyExchangeFormValues {
	from_currency: string;
	to_currency: string;
	exchange_rate: number | string;
}
