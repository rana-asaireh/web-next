import {Errors} from '@/core/models/error.class';
import {IElasticResponse} from '@core/ui/components/models/elastic-search.interface';
import {FieldValues} from 'react-hook-form';

export interface IJobTemplates extends IElasticResponse {
	docs: IJobTemplate[];
}

export interface IJobTemplate {
	_id: string;
	deleted: boolean;
	name: string;
	createdAt: string;
}
export interface IUseJobTemplate {
	loading: boolean;
	error: Errors | null;
	addJobTemplate: (data: FieldValues) => Promise<void>;
	editJobTemplate: ({
		jobTemplateId,
		data
	}: {
		jobTemplateId: string;
		data: FieldValues;
	}) => Promise<void>;
	deleteJobTemplate: ({
		templateId,
		params,
		restore
	}: {
		templateId: string;
		params?: string;
		restore: boolean;
	}) => Promise<void>;
}
