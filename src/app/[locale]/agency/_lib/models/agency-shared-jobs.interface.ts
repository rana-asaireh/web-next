import {IElasticResponse, IKbListCardItem, ITranslations} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';

export interface ISharedJob extends Omit<IKbListCardItem, 'job_post'> {
	search_field: string;
	created_at: string;
	cvs_uploaded: number;
	job_post: {
		job_post_number: string;
		basic_details: {
			number_of_vacancies: number;
			org_structure: {
				name: string;
			};
			title: string;
		};
		extra_details: {
			job_city: {
				translations: ITranslations;
			}[];
			job_country: {
				translations: ITranslations;
			};
		};
	};
}
export interface ISharedJobsList extends IElasticResponse {
	docs: ISharedJob[];
}
export interface ISharedJobsReturn {
	isLoading: boolean;
	sharedJobsData?: ISharedJobsList;
	sharedJobsError?: Errors | null;
}
