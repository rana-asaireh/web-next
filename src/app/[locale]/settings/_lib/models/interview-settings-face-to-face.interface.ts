import {IElasticResponse} from '@bloovo/web-core/ui';
import {IInputBuilderData} from './input-builder/input-builder.interface';

export interface IInterviewFaceToFaceResponse extends IElasticResponse {
	docs: IInputBuilderData[];
}
