import {IElasticResponse} from '@bloovo/web-core/ui';
import {IInputBuilderData} from '../models/input-builder/input-builder.interface';

export interface IJobPostExtraFieldsResponse extends IElasticResponse {
	docs: IInputBuilderData[];
}
