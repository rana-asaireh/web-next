import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {getUserFullAddress} from '@bloovo/web-core/utils';
import {EMPLOYERS_APIS} from '../constants/apis';

export const getEmployersStatusColor = ({
	isActive
}: {
	isActive: boolean;
}): string =>
	isActive ? LAYOUT_COLORS.SUCCESS_COLOR : LAYOUT_COLORS.PENDING_COLOR;

export const getEmployersStatusText = ({
	isActive,
	t
}: {
	isActive: boolean;
	t: ITranslateFunction;
}): string => (isActive ? t('active') : t('pending'));
export const revalidateEmployersListAfterActivation = async ({
	queryString
}: {
	queryString?: string;
}): Promise<void> => {
	await revalidateByBaseApiKeys({
		keysToRevalidate: [`${EMPLOYERS_APIS.EMPLOYERS_LIST}${queryString}`],
		revalidate: true
	});
};
export const getEmployerDetails = ({
	cityName,
	countryName,
	email,
	sector,
	t
}: {
	name: string;
	email: string;
	countryName: string;
	cityName?: string;
	sector: string;
	t: ITranslateFunction;
}): string[] => {
	const fullAddress = getUserFullAddress({
		city: cityName,
		country: countryName,
		t
	});

	return [fullAddress, email, sector];
};
