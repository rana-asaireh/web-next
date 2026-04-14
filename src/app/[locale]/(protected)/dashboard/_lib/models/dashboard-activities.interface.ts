import {IJobseeker} from '@users/_lib/models/user.interface';
import {IProcessLogComment} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/models/process-logs.interface';
import {IElasticResponse, ITranslatedEntity} from '@bloovo/web-core/ui';

export interface IDashboardActivities extends IElasticResponse {
	docs: IDashboardActivity[];
}

export interface IDashboardActivity {
	_id: string;
	createdBy: {
		_id: string;
		companyName: string;
	};
	jobApplication: {
		_id: string;
		jobseeker: IJobseeker;
	};
	jobPost: {
		jobInformation: {
			jobTitle: string;
		};
		publishedDate: string;
	};
	log: IProcessLogComment;
	stage: ITranslatedEntity;
	createdAt: string;
}
