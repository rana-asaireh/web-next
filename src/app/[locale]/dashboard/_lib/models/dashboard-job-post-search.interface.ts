interface IJobTranslationEntry {
	job_post?: string;
	job_seeker?: string;
}

interface IJobLocationTranslations {
	EN?: IJobTranslationEntry;
	AR?: IJobTranslationEntry;
}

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
				translations?: IJobLocationTranslations;
			};
			job_city?: Array<{
				translations?: IJobLocationTranslations;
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

import {CardColor} from '@dashboard/_lib/models/dashboard-job-post-search.type';

export type {CardColor};

export interface DashboardJobListProps {
	title: string;
	jobs: IJobPostHit[];
	isLoading: boolean;
	color: CardColor;
	noDataLabel: string;
}

export interface DashboardJobListCardProps {
	job: IJobPostHit;
	color: CardColor;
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

export interface DashboardJobCardProps {
	job: IDashboardJobCardHit;
	color: string;
	t: (key: string) => string;
}

export interface IUseDashboardJobPostSearch {
	jobPostSearchData: IDashboardJobPostSearch | undefined;
	isLoading: boolean;
}
