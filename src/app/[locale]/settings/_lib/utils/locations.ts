import {mutate} from 'swr';
import {LOCATIONS_LINKS} from '../constants/api';

export const revalidateLocationList = async (
	params?: string
): Promise<void> => {
	const queryParams = params ? '?' + params : '';
	await mutate(`${LOCATIONS_LINKS.LOCATIONS_LIST}${queryParams}`);
};
