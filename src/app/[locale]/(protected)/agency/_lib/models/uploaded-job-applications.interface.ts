import {IElasticResponse, IKbListCardItem, IKbTab} from '@bloovo/web-core/ui';
import {
	IAgencyApplicant,
	IAgencyApplicationsListItemDataReturns
} from '@agency/_lib/models/shared-applications.interface';
import {Errors} from '@bloovo/web-core/models';

export interface IAgencyJobPost extends IKbListCardItem {
	basic_details: {title: string};
}
export interface IAgencyJobPostList extends IElasticResponse {
	docs: IAgencyJobPost;
}
export interface UploadedJobApplicationsReturns {
	jobId: string;
	agencyId: string;
	isLoading: boolean;
	page?: number;
	totalPages?: number;
	totalDocs?: number;
	uploadedJobApplications?: IAgencyApplicant[];
	uploadedJobApplicationsError: Errors | null;
	title: string;
}
export interface IUploadedJobAgentCandidatesItem extends IKbListCardItem {
	full_name: string;
	last_name: string;
	first_name: string;
	profile_picture: string;
	sequential_id: string;
	_id: string;
	uploaded_by_agency: {
		at: string;
		from: string;
	};
	recruiter_response: {
		status: string;
	};
	job_post: string;
}
export interface IUploadedJobAgentCandidatesList extends IElasticResponse {
	docs: IUploadedJobAgentCandidatesItem[];
}
export interface IUploadedJobAgentCandidatesReturns {
	jobId: string;
	agencyId: string;
	title: string;
	jobAgencyCandidateList: IUploadedJobAgentCandidatesItem[];
	page?: number;
	totalPages?: number;
	totalDocs?: number;
	jobAgencyCandidateError: Errors | null;
	isLoading: boolean;
}
export interface IAgencyCandidateCardReturns {
	profilePictureSrc?: string;
	agencyApplicationsListItemData: IAgencyApplicationsListItemDataReturns[];
	isDeleteModalOpened: boolean;
	onOpenDeleteModal: () => void;
	onCloseDeleteModal: () => void;
	id: string;
	handleDelete: ({candidateId}: {candidateId?: string}) => Promise<void>;
	isLoadingDeleteCandidate: boolean;
	candidate_name: string;
}
export interface IAgencyCandidateTabsReturns {
	uploadedJobAgentCandidatesTabs: IKbTab[];
	handleChangeTab: ({value}: {value: string}) => void;
	jobId: string;
	agencyId: string;
	isAgencyCandidateProtectedWorkFlow: boolean;
	activeTab: string;
}
