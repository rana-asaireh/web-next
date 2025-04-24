import {ITranslations} from '@core/ui/components/models/translation.interface';
import {IProcessLogCreatedBy} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/models/process-logs.interface';

export interface ITeamFeed {
	stage: ITeamFeedStage;
	feeds: IFeed[];
}

export interface ITeamFeedStage {
	name: string;
	translations: ITranslations;
}

export interface IFeed {
	feedback: string;
	createdBy: IProcessLogCreatedBy;
	createdAt: string;
}
