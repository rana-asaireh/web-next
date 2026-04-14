import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {IAgencyApplicant} from '@agency/_lib/models/shared-applications.interface';
import {Errors} from '@bloovo/web-core/models';

export interface IAgencyJobPost extends IKbListCardItem {}
export interface IAgencyJobPostList extends IElasticResponse {
	docs: IAgencyJobPost[];
}
export interface UploadedJobApplicationsReturns {
	jobId: string;
	agencyId: string;
	isLoading: boolean;
	page?: number;
	pages?: number;
	totalDocs?: number;
	uploadedJobApplications?: IAgencyApplicant[];
	uploadedJobApplicationsError: Errors | null;
	title: string;
}
