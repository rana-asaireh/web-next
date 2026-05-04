import {IJobseeker} from '@users/_lib/models/user.interface';
import {IProcessLogComment} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/models/process-logs.interface';
import {IElasticResponse, ITranslatedEntity} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';

interface IProcessLogUser {
	full_name?: string;
}

interface IProcessLogActor extends IProcessLogUser {
	first_name?: string;
	last_name?: string;
	delegatee?: IProcessLogUser;
}

interface IProcessLogAuthor {
	by?: IProcessLogActor;
	delegatee?: IProcessLogUser;
}

interface ICandidateIdentity {
	fullName: string;
	jobTitle?: string;
}

interface IActivityCommentDelegatee extends IProcessLogUser {
	full_name: string;
}

interface IActivityCommentBy extends IActivityCommentDelegatee {
	_id: string;
}

export interface IDashboardActivities extends IElasticResponse {
	docs: IDashboardActivity[];
}

export interface IDashboardActivity {
	_id: string;
	job_application: {
		_id: string;
		jobseeker: IJobseeker & {fullName: string};
		job_post: {
			_id: string;
			basic_details: {
				title: string;
				org_structure: ITranslatedEntity;
			};
			translations?: Record<string, {title: string}>;
			publishing_date: string;
		};
	};
	stage: ITranslatedEntity;
	log?: IProcessLogComment;
	createdBy?: {
		companyName?: string;
		fullName?: string;
	};
	comments: {
		comment: string[];
		by: IActivityCommentBy;
		delegatee?: IActivityCommentDelegatee;
		action_at: string;
	};
	createdAt: string;
}

export interface IDashboardProcessLogComment extends IProcessLogAuthor {
	at: string;
	comment: string[];
	reason?: string;
	type?: string;
	suggested_dates?: Array<{start?: string; end?: string; date?: string; timezone?: string}>;
}

export interface IDashboardProcessLogEntry {
	_id?: string;
	created_at?: string;
	created_by?: IProcessLogActor & {_id?: string};
	stage?: {name?: string; translations?: Record<string, {name?: string}>};
	moved_back?: boolean;
	comments?: IDashboardProcessLogComment[];
}

export interface IDashboardProcessLogsProps extends ICandidateIdentity {
	processLogs: IDashboardProcessLogEntry[];
	isLoading: boolean;
}

export interface IProcessLogPayloadEntry {
	action: string;
	action_by?: string;
	date?: string;
	time?: string;
	file?: string;
	is_stage?: boolean;
}

export interface IResolveProcessLogCommentProps extends IProcessLogAuthor, ICandidateIdentity {
	commentWords: string[];
	reason?: string;
	stageName: string;
	t: ITranslateFunction;
	type?: string;
}

export interface IResolveProcessLogCommentResult {
	commentBy?: string;
	commentText: string;
	hasDocument: boolean;
	isRejectionReason: boolean;
	isAcceptReason: boolean;
}
