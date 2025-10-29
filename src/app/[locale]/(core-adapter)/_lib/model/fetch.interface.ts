import {HttpResponseStatus} from '@bloovo/web-core/models';
import { IFieldError } from './general';

export interface IErrorDataResponse extends IFieldError{
	status?: HttpResponseStatus;
	status_code?: HttpResponseStatus;
	title?: string;
	message: string;
}
