export interface IMetadataResponse {
	mainTitle: string;
	description: string;
	keywords: string[];
	logo: string;
	openGraphImage: string;
}

export interface IPaginationResponse {
	page: number;
	totalDocs: number;
	limit: number;
	totalPages: number;
	hasNextPage: boolean;
	hasPrevPage: boolean;
	nextPage?: number;
	prevPage?: number;
}

export interface ILookUpInfo {
	id: string;
	value: string;
	label: string;
}
