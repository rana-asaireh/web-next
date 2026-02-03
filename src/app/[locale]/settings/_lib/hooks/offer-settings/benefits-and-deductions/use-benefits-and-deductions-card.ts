import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IBenefitItem} from '@settings/_lib/models/benefits-and-deductions.interface';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';
import {useLocale, useTranslations} from 'next-intl';

export const useBenefitsAndDeductionsCard = ({
	benefitItem
}: {
	benefitItem: IBenefitItem;
}): {location: string; nationalities: string} => {
	const t = useTranslations('benefits_and_deductions');
	const tCore = useTranslations('core');
	const locale = useLocale();

	const getProjectLocationText = (benefitItem: IBenefitItem): string => {
		const {city, country} = benefitItem;
		if (city) {
			const cityName = getFieldTranslation({field: city as IBaseLookup, locale, translationKey: 'job_post'});
			const countryName = country
				? getFieldTranslation({field: country as IBaseLookup, locale, translationKey: 'job_post'})
				: '';

			return tCore('location_text', {countryName, cityName});
		}

		if (country) {
			const countryName = getFieldTranslation({
				field: country as IBaseLookup,
				locale,
				translationKey: 'job_post'
			});

			return tCore('location_text', {countryName, cityName: t('all_cities')});
		}

		return t('all_countries');
	};

	const getNationalitiesText = (benefitItem: IBenefitItem): string => {
		const {candidate_nationalities} = benefitItem;
		if (!candidate_nationalities || candidate_nationalities.length === 0) {
			return t('all');
		}

		const nationalities = candidate_nationalities
			.map((nationality) => {
				return getFieldTranslation({field: nationality as IBaseLookup, locale, translationKey: 'job_post'});
			})
			.join(tCore('comma_with_space'));

		return nationalities;
	};

	return {
		location: getProjectLocationText(benefitItem),
		nationalities: getNationalitiesText(benefitItem)
	};
};
