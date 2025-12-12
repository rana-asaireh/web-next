import {IFieldError} from '@errors/_lib/model/general';
import {HttpResponseStatus, IFetchOptions} from '@bloovo/web-core/models';
import {IElasticResponse} from '@bloovo/web-core/ui';

export interface IErrorDataResponse extends IFieldError {
	status?: HttpResponseStatus;
	status_code?: HttpResponseStatus;
	title?: string;
	message: string;
}
export interface IGlobalErrorHandlerParams {
	fetchUrl: string;
	fetchOptions: IFetchOptions;
	errorData: IErrorDataResponse | Blob | unknown;
	apiPrefix?: boolean;
	url: string;
}

export interface IElasticSearchResponse<T> extends Omit<IElasticResponse, 'total'> {
	hits: {
		hits: Array<{
			_id: string;
			type: string;
			_source: T;
		}>;
		total: {
			value: number;
			relation: string;
		};
	};
}
