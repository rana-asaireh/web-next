import {IJobseeker} from '@users/_lib/models/user.interface';
import {IProcessLogComment} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/models/process-logs.interface';
import {IElasticResponse, ITranslatedEntity} from '@bloovo/web-core/ui';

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
			translations?: {
				[key: string]: {
					title: string;
				};
			};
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
		by: {
			_id: string;
			full_name: string;
		};
		delegatee?: {
			full_name: string;
		};
		action_at: string;
	};
	createdAt: string;
}
