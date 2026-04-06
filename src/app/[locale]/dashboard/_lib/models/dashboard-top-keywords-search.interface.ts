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
	totalDocs?: {
		value?: number;
	};
	total_searches?: number;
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
