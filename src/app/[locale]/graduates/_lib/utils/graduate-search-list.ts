import {ITranslateFunction} from '@bloovo/web-core/models';

export const formatLocation = ({
	city,
	country,
	t
}: {
	city?: string;
	country?: string;
	t?: ITranslateFunction;
}): string => {
	const separator = t ? `${t('comma')} ` : ', ';

	return [city, country].filter(Boolean).join(separator);
};
