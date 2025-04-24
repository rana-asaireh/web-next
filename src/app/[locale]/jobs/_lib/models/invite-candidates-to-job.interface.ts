import {CandidateSourceToApplyInvite} from '@jobs/_lib/models/candidate-source.type';

export interface IInviteCandidatesToJob {
	jobPost: string;
	jobseeker: string;
}
export interface IBulkInviteCandidatesToJob {
	jobPost: string;
	jobseekers?: string[];
	selectAllPages?: boolean;
	source: CandidateSourceToApplyInvite;
}
export interface IGetJobPostList {
	candidatesIds?: string[];
	isSelectAllPagesSelected?: boolean;
	newSearchValue?: string;
}
