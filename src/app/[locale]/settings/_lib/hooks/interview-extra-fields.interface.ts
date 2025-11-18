import {IElasticResponse} from '@bloovo/web-core/ui';
import {IInputBuilderData} from '../models/input-builder/input-builder.interface';

export interface IInterviewExtraFieldsResponse extends IElasticResponse {
	docs: IInputBuilderData[];
}
