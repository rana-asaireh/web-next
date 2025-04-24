import {
	ITranslatedEntity,
	ITranslations
} from '@core/ui/components/models/translation.interface';
import {UserType} from '@users/_lib/models/user.type';

export interface IProcessLog {
	stage: IProcessLogStage;
	logs: IProcessLogDetails[];
}

export interface IProcessLogStage {
	name: string;
	translations: ITranslations;
}

export interface IProcessLogDetails {
	log: IProcessLogComment;
	by: IProcessLogCreatedBy;
	createdBy: IProcessLogCreatedBy;
	createdAt: string;
}

export interface IProcessLogComment {
	action: string;
	source?: ITranslatedEntity;
	destination?: ITranslatedEntity;
	details?: {
		value: string | string[];
		name: string | string[];
		reason: string;
	};
}
export interface IProcessLogCreatedBy {
	companyName?: string;
	fullName?: string;
	type: UserType;
}
