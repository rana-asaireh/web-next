import {IElasticResponse} from '@core/ui/components/models/elastic-search.interface';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';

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
	companyName: string;
}
export interface IPublicJobs extends IElasticResponse {
	docs: ILandingJobItem[];
}
