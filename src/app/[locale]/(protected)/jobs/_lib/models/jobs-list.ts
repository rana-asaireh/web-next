import {IElasticResponse} from '@bloovo/web-core/ui';
import {IJobDoc} from './job-doc';

export interface IJobsList extends IElasticResponse {
	docs: IJobDoc[];
}
export interface IEditJobProps {
	id?: string;
}
