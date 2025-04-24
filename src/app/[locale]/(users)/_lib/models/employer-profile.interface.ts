import {IElasticResponse} from '@core/ui/components/models/elastic-search.interface';
import {ITranslations} from '@/core/ui/components/models/translation.interface';

export interface IBaseEmployer {
	_id: string;
	companyName: string;
	companyLogo?: string;
	country: {
		name: string;
		translations?: ITranslations;
	};
	city: {
		name: string;
		translations?: ITranslations;
	};
}
export interface IEmployer extends IBaseEmployer {
	email: string;
	crNumber: string;
	numberOfEmployees: {
		name: string;
		translations?: ITranslations;
	};
	website?: string;
	companyType: {
		name: string;
		translations?: ITranslations;
	};
	sector: {
		name: string;
		translations?: ITranslations;
	};
	coverPicture?: string;
	contactInfo: IContactInfo;
	isActive: boolean;
	completed: boolean;
	aboutCompany?: string;
	companyEmail: string;
	[key: string]: unknown;
}
export interface IContactInfo extends ISocialLinks {
	phoneNumber?: string;
	addressLine1?: string;
	addressLine2?: string;
	poBox?: string;
}

export interface ISocialLinks {
	facebookUrl?: string;
	xUrl?: string;
	linkedinUrl?: string;
	instagramUrl?: string;
}

export interface IProfileInfoSubtitles {
	sector: string;
	type: string;
	numberOfEmployees: string;
	crNumber: string;
	website?: string;
}

export interface IProfileDetails {
	contactDetails: {
		phoneNumber: string;
		email: string;
	};
	addressDetails: {
		addressLine1: string | undefined;
		addressLine2: string | undefined;
		poBox?: string | undefined;
		countryCityAddress: string;
	};
}

export interface IBaseEmployers extends IElasticResponse {
	docs: IBaseEmployer[];
}
