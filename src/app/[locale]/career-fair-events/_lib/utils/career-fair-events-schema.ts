import {ITranslateFunction} from '@bloovo/web-core/models';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';

export const CareerFairEventCardSchema = ({
	t,
	careerFairEvent,
	locale
}: {
	t: ITranslateFunction;
	careerFairEvent: ICareerFairEvent;
	locale: string;
}): {title: string; value: string}[] => {
	const cityName = getFieldTranslation({
		field: careerFairEvent.city,
		locale,
		translationKey: 'job_post'
	});

	const countryName = getFieldTranslation({
		field: careerFairEvent.country,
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
			value: careerFairEvent.address
		},
		{
			title: t('gender'),
			value: getFieldTranslation({
				field: careerFairEvent.gender,
				locale,
				translationKey: 'job_post'
			})
		},
		{
			title: t('start_date'),
			value: formatDate({locale, dateString: careerFairEvent.start_date})
		},
		{
			title: t('end_date'),
			value: formatDate({locale, dateString: careerFairEvent.end_date})
		}
	];
};
