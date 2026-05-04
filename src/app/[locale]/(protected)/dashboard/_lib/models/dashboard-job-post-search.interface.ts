import {ITranslateFunction} from '@bloovo/web-core/models';
import {ITranslations} from '@bloovo/web-core/ui';
import {CardColor} from '@dashboard/_lib/models/dashboard.type';

export interface IJobPostHit {
	_id: string;
	_source: {
		basic_details: {
			title: string;
		};
		translations?: {
			EN?: {title?: string};
			AR?: {title?: string};
		};
		extra_details: {
			expiry_date: string;
			job_country?: {
				translations?: ITranslations;
			};
			job_city?: Array<{
				translations?: ITranslations;
			}>;
		};
		created_at: string;
	};
}

export interface IDashboardJobPostSearch {
	recently_added: {hits: {hits: IJobPostHit[]}};
	soon_to_expire: {hits: {hits: IJobPostHit[]}};
	expired: {hits: {hits: IJobPostHit[]}};
}
export interface IDashboardJobListProps {
	title: string;
	jobs: IJobPostHit[];
	isLoading: boolean;
	color: CardColor;
	noDataLabel: string;
}
export interface IDashboardJobCardSource {
	job_title: string;
	expiry_at: string;
	created_at: string;
	city?: {name_en?: string};
	country?: {name_en?: string};
}

export interface IDashboardJobCardHit {
	_id: string;
	_source: IDashboardJobCardSource;
}

export interface IDashboardJobCardProps {
	job: IDashboardJobCardHit;
	color: string;
	t: ITranslateFunction;
}

export interface IUseDashboardJobPostSearch {
	jobPostSearchData: IDashboardJobPostSearch | undefined;
	isLoading: boolean;
}
