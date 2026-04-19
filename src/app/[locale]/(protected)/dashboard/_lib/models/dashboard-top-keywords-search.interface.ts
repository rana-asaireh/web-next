export interface IDashboardTopKeywordsSearch {
	search?: {
		total_searches: number;
		common_keywords: {
			docs: {
				_id: string;
				count: number;
			}[];
			totalDocs?: number;
			limit?: number;
			page?: number;
			totalPages?: number;
			pagingCounter?: number;
			hasPrevPage?: boolean;
			hasNextPage?: boolean;
			prevPage?: number | null;
			nextPage?: number | null;
		};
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
