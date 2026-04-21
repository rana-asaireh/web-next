export interface IDashboardTopKeywordBucket {
	key: string;
	doc_count: number;
}

export interface IDashboardTopKeywordsSearch {
	search?: {
		total_searches: number;
		common_keywords: {
			docs: {
				_id: string;
				count: number;
			}[];
		};
	};
	topKeyword?: {
		buckets: IDashboardTopKeywordBucket[];
	};
	totalDocs?: {
		value?: number;
	};
	total_searches?: number;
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
