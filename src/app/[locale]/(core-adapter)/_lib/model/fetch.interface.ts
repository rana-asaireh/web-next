import {HttpResponseStatus} from '@bloovo/web-core/models';

export interface IErrorDataResponse {
	status?: HttpResponseStatus;
	status_code?: HttpResponseStatus;
	title?: string;
	message: string;
}
