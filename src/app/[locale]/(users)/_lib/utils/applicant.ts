import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';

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
