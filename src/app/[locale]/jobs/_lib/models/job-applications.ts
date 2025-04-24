import {IElasticResponse} from '@core/ui/components/models/elastic-search.interface';
import {IJobseeker} from '@users/_lib/models/user.interface';
import {IStage} from '@jobs/_lib/models/stages.interface';

export interface IJobApplications extends IElasticResponse {
	docs: IJobApplication[];
}

export interface IJobApplication {
	_id: string;
	createdAt: string;
	updatedAt: string;
	deleted: boolean;
	jobPost: string;
	jobseeker: IJobseeker;
	matchingScore: number;
	sortOrder: number;
	currentStage: IStage;
	teamFeedsCount: number;
	ratingsCount: number;
	documentsCount: number;
}

export interface IApplicationActionsCardSchema {
	candidateId: string;
	cvId?: string;
	applicationId?: string;
	currentStage?: IStage;
	videoProfileId?: string;
	deletedJobseeker?: boolean;
}
