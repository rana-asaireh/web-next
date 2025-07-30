import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

export interface IJobTemplates extends IElasticResponse {
	docs: IJobTemplate[];
}

export interface IJobTemplate extends IKbListCardItem {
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
