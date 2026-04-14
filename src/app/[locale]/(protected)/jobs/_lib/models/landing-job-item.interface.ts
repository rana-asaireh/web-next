import {ITranslatedEntity, IElasticResponse} from '@bloovo/web-core/ui';
import {ILocalizedCompanyInfoInterface} from '@users/_lib/models/employer-profile.interface';

export interface ILandingJobItem {
	_id: string;
	publishedDate: string;
	employer: IEmployer;
	jobInformation: {
		jobTitle: string;
		city: ITranslatedEntity;
		country: ITranslatedEntity;
		startDate: string;
	};
}

export interface IFormattedLandingJobItem extends IEmployer {
	_id: string;
	country: string;
	city: string;
	jobTitle: string;
	publishedDate: string;
}
export interface IEmployer {
	companyLogo?: string | null;
	translations?: ILocalizedCompanyInfoInterface;
}
export interface IPublicJobs extends IElasticResponse {
	docs: ILandingJobItem[];
}
