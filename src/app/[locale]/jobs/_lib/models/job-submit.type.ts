import {ITranslations} from '@/core/ui/components/models/translation.interface';
import {Override} from '@/core/models/general';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';

import {IStageClone} from '@jobs/_lib/models/stages.interface';
import {IJobInformation} from './job-doc';

export interface IJobSubmitInformationEntity {
	_id: string;
	type: string;
	translations: ITranslations;
}

export interface IJobSubmitSkill {
	_id: string;
	skill: {
		_id: string;
		type: string;
		translations: ITranslations;
	};
	level: string;
}

export interface IJobSubmitResponse {
	_id: string;
	createdAt: string;
	updatedAt: string;
	jobInformation: Override<
		IJobInformation,
		{
			jobType: IJobSubmitInformationEntity;
			experienceLevel: IJobSubmitInformationEntity;
			country: IJobSubmitInformationEntity;
			city: IJobSubmitInformationEntity;
			sector: IJobSubmitInformationEntity;
			minimumEducation: IJobSubmitInformationEntity;
			certificates: IJobSubmitInformationEntity[];
		}
	>;
	summary: string;
	jobDescription: string;
	jobRequirements: string;
	skills: IJobSubmitSkill[];
	benefits: string[];
	jobStatus: ITranslatedEntity;
	employer: {
		_id: string;
		email: string;
		companyName: string;
		type: string;
	};
	jobPostNumber: number;
	stagesClone: IStageClone[];
	unsavedChanges: boolean;
	jobTemplate?: {
		_id: string;
		name: string;
	};
}
