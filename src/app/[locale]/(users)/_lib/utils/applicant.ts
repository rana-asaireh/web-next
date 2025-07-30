import {LANGUAGES} from '@bloovo/web-core/constants';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {ITranslatedEntity} from '@bloovo/web-core/ui';
import {getDataTranslation} from '@bloovo/web-core/utils';
import {IBaseCurrency, ICurrency} from '@jobs/_lib/models/applicant.interface';

export const getApplicantSkills = ({
	skill,
	locale
}: {
	skill: ITranslatedEntity;
	locale: LanguagesAbbreviations;
}): string => {
	return (
		skill?.translations?.[locale.toUpperCase() as LanguagesAbbreviations]
			?.Jobseeker || skill?.name
	);
};
export const getApplicantLanguages = ({
	language,
	locale
}: {
	language: ITranslatedEntity;
	locale: LanguagesAbbreviations;
}): string => {
	return (
		language?.translations?.[locale.toUpperCase() as LanguagesAbbreviations]
			?.Jobseeker || language?.name
	);
};

// Helper to get User currency based on user data
export const getUserCurrency = ({
	locale,
	currency
}: {
	locale: LanguagesAbbreviations;
	currency: IBaseCurrency | ICurrency | ITranslatedEntity;
}): string => {
	return locale == LANGUAGES.ar.abbreviation
		? getDataTranslation({
			field: currency as ITranslatedEntity,
			defaultValue: currency?.name || '',
			locale
		})
		: (currency as IBaseCurrency)?.abbreviation || '';
};
