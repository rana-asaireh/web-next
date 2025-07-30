import {ITranslations, IElasticResponse} from '@bloovo/web-core/ui';

export interface ILocalizedCompanyInfoInterface {
	AR: {
		aboutCompany?: string;
		companyName?: string;
	};
	EN: {
		aboutCompany?: string;
		companyName?: string;
	};
}

export interface ILocalizedCompanyDataInterface {
	companyData: {
		companyNameAr?: string;
		companyNameEn?: string;
		aboutCompanyAr?: string;
		aboutCompanyEn?: string;
	};
}

export interface IBaseEmployer {
	_id: string;
	translations?: ILocalizedCompanyInfoInterface;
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
	translations?: ILocalizedCompanyInfoInterface;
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
	snapchatUrl?: string;
	tiktokUrl?: string;
	whatsappUrl?: string;
	telegramUrl?: string;
	portfolioUrl?: string;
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
