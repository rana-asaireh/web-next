export interface IDashboardTopKeywordsSearch {
	topKeyword: {
		doc_count_error_upper_bound: string;
		sum_other_doc_count: string;
		buckets: {
			key: string;
			doc_count: string;
		}[];
	};
	total: {
		value?: string;
	};
	totalDocs: {
		value?: number;
	};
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
