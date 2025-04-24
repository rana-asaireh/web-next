import {IJobseeker} from '@users/_lib/models/user.interface';
import {IElasticResponse} from '@core/ui/components/models/elastic-search.interface';
import {IProcessLogComment} from '@/app/[locale]/jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/models/process-logs.interface';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';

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
