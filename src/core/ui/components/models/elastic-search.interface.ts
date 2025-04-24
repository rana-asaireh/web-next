export interface IElasticResponse {
	page: number;
	size: number;
	total: number;
	pages: number;
	aggregation?: IAggregations;
}

// Adjusted Aggregation interface based on external system
export interface IAggregations {
	[key: string]: IAggregationBucket; // Dynamic keys to support various aggregation types
}

export interface IAggregationBucket {
	doc_count: number;
	key: string;
	deleted?: {
		doc_count: number;
	};
	active?: {
		doc_count: number;
	};
	buckets: {key: string; doc_count: number; name?: string; value?: string}[];
}
