import {ITranslateFunction} from '@bloovo/web-core/models';
import {ICareerFairEvents} from '@career/_lib/models/career-fair-events.interface';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';

export const CareerFairEventsCardSchema = ({
	t,
	careerFairEvents,
	locale
}: {
	t: ITranslateFunction;
	careerFairEvents: ICareerFairEvents;
	locale: string;
}): {title: string; value: string}[] => {
	const cityName = getFieldTranslation({
		field: careerFairEvents.city,
		locale,
		translationKey: 'job_post'
	});

	const countryName = getFieldTranslation({
		field: careerFairEvents.country,
		locale,
		translationKey: 'job_post'
	});

	const countryAndCity = [cityName, countryName].filter(Boolean).join(t('comma') + ' ');

	return [
		{
			title: '',
			value: countryAndCity
		},
		{
			title: t('address'),
			value: careerFairEvents.address
		},
		{
			title: t('gender'),
			value: getFieldTranslation({
				field: careerFairEvents.gender,
				locale,
				translationKey: 'job_post'
			})
		},
		{
			title: t('start_date'),
			value: formatDate({locale, dateString: careerFairEvents.start_date})
		},
		{
			title: t('end_date'),
			value: formatDate({locale, dateString: careerFairEvents.end_date})
		}
	];
};
