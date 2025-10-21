import {IElasticResponse, ITranslations} from '@bloovo/web-core/ui';

export interface IBaseLookup {
	_id: string;
	job_post: string;
	job_post_enabled: boolean;
	job_seeker: string;
	job_seeker_enabled: boolean;
	translations: ITranslations;
	deleted?: boolean;
	order?: number;
}

export interface ILookupPayload<T = IBaseLookup> extends IElasticResponse {
	docs: T[];
}
