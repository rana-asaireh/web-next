import {IElasticResponse} from '@bloovo/web-core/ui';

export interface IDashboardTopKeywordsSearchCommonKeywords extends IElasticResponse {
	docs: {
		_id: string;
		count: number;
	}[];
}

import {IElasticResponse} from '@bloovo/web-core/ui';

export interface IDashboardTopKeywordsSearchRecords extends IElasticResponse {
	docs: {
		_id: string;
		count: number;
	}[];
}

export interface IDashboardTopKeywordsSearch {
	search?: {
		total_searches: number;
		common_keywords: IDashboardTopKeywordsSearchRecords;
	};
}

export interface IUseDashboardTopKeywordsSearch {
	topKeywordsData: IDashboardTopKeywordsSearch | undefined;
	isLoading: boolean;
	canShowMoreButton: boolean;
	topKeywordsSearchPage: string;
}

export interface IUseTopKeywordsSearchWrapperResponse {
	topKeywordsData: IDashboardTopKeywordsSearch | undefined;
	isLoadingTopKeywords: boolean;
	pages: number;
	page: number;
	dashboardPage: string;
	topKeywordsPage: string;
	topKeywordsParams: URLSearchParams;
}
