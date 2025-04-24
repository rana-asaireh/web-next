import {KeyedMutator, SWRConfiguration} from 'swr';
import {HTTPMethod} from './http.type';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {Errors} from '@core/models/error.class';

export interface IFetchOptions extends RequestInit {
	method?: HTTPMethod;
	headers?: HeadersInit;
	payload?: unknown;
	next?: {
		tags?: string[];
		revalidate?: number;
	};
	isFormData?: boolean;
}

export interface IAdditionalOptions {
	currentUser?: IUserLoginData;
	nextLocale?: string;
}

export interface UseJbFetchResponse<T> {
	data: T | undefined;
	error: Errors | null;
	isLoading: boolean;
	mutate?: KeyedMutator<T>;
}

export interface IUseJbFetchPayload {
	url: string;
	options?: IFetchOptions;
	shouldHitApi?: boolean;
	swrOptions?: SWRConfiguration;
}
