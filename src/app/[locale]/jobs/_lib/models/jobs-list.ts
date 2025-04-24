import {IElasticResponse} from '@core/ui/components/models/elastic-search.interface';
import {IJobDoc} from './job-doc';

export interface IJobsList extends IElasticResponse {
	docs: IJobDoc[];
}
export interface IEditJobProps {
	id?: string;
}
