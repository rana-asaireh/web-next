import {IJobseeker} from '@users/_lib/models/user.interface';
import {IElasticResponse} from '@core/ui/components/models/elastic-search.interface';

export interface ISuggestedCandidates extends IElasticResponse {
	docs: ISuggestedCandidate[];
}

export interface ISuggestedCandidate {
	_id: string;
	createdAt: string;
	updatedAt: string;
	deleted: boolean;
	jobPost: string;
	jobseeker: IJobseeker;
	matchingScore: number;
	sortOrder: number;
}
