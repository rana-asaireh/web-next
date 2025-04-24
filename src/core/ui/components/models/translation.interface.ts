export interface ITranslatedEntity {
	_id: string;
	type: string;
	name: string;
	translations: ITranslations;
}

export interface ITranslations {
	AR?: TranslationDetails;
	EN?: TranslationDetails;
}

export interface TranslationDetails {
	Admin: string;
	Jobseeker: string;
	Employer: string;
	Employee: string;
	name?: string;
}
