import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {ITranslateFunction} from '@core/models/translation.interface';
import {EMPLOYERS_API_LINKS} from '@users/_lib/constants/apis';
import {revalidateByBaseApiKeys} from '@core/utils/swr';
import {getUserFullAddress} from '@core/utils/general';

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
		keysToRevalidate: [
			`${EMPLOYERS_API_LINKS.EMPLOYERS_LIST}${queryString}`
		],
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
