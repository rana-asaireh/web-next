import {IElasticResponse} from '@bloovo/web-core/ui';

/**
 * Interface for Elasticsearch hit total metadata
 */
export interface IElasticHitsTotal {
	value: number;
	relation: string;
}

/**
 * Interface for a single Elasticsearch hit/document
 */
export interface IElasticHit<T> {
	_index: string;
	_id: string;
	_score: number | null;
	_source: T;
	_ignored?: string[];
	sort?: number[];
}

/**
 * Interface for Elasticsearch hits container
 */
export interface IElasticHits<T> {
	total: IElasticHitsTotal;
	max_score: number | null;
	hits: IElasticHit<T>[];
}

/**
 * Interface for Elasticsearch shards metadata
 */
export interface IElasticShards {
	total: number;
	successful: number;
	skipped: number;
	failed: number;
}

/**
 * Extended aggregation bucket interface that covers both web-core structure
 * and sub-aggregation nesting patterns from Elasticsearch responses
 */
export interface IAggregationBucket {
	key: string;
	doc_count: number;
	// Sub-aggregation nesting for ES responses
	value?: {
		buckets: Array<{key: string}>;
	};
	// From web-core version - status aggregations
	deleted?: {
		doc_count: number;
	};
	active?: {
		doc_count: number;
	};
	// Nested buckets with optional name/value
	buckets?: {key: string; doc_count: number; name?: string; value?: string}[];
}

/**
 * Main interface for Elasticsearch API response
 * Generic type T represents the document type in _source
 */
export interface IElasticSearchResponse<T> {
	took: number;
	timed_out: boolean;
	_shards: IElasticShards;
	hits: IElasticHits<T>;
	aggregations?: Record<string, unknown>;
}

/**
 * Interface for formatted elastic response
 * Extends IElasticResponse from web-core and adds generic docs array with _id
 * Used as return type for formatElasticResponse utility
 */
export interface IFormattedElasticResponse<T> extends IElasticResponse {
	docs: (T & {_id: string})[];
	aggregations?: Record<string, unknown>;
}
