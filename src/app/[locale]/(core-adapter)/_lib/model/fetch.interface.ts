import {IFieldError} from '@errors/_lib/model/general';
import {HttpResponseStatus, IFetchOptions} from '@bloovo/web-core/models';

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

// declare global {
// 	interface Window {
// 		__kbFetchGlobalErrorHandler?: <T>(params: IGlobalErrorHandlerParams) => Promise<T>;
// 	}
// }
