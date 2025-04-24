import {IPaginatedResponse} from '@core/models/api-interface';
import {UserType} from '@users/_lib/models/user.type';

export interface ILookup {
	lookupCallApi?: ILookupCallApi;
	dependentFieldValue?: string;
	searchValue?: string;
}

export interface ILookupCallApi {
	key: string;
	dependentKey?: string;
	type?: UserType;
	dependentPreferredKey?: string;
}

export interface ILookupPayload {
	docs: IPaginatedResponse;
	page: number;
	pages: number;
	size: number;
	total: number;
}
