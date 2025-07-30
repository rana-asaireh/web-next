import {revalidateByExactMatchApiKeys} from '@core-adapter/_lib/utils/swr';
import {OFFERS_SETTINGS_API_LINKS} from '../constants/api';
import {mutate} from 'swr';

export const revalidateOfferLettersListByKeys = async ({
	offerLetterId
}: {
	offerLetterId?: string;
}): Promise<void> => {
	revalidateByExactMatchApiKeys({
		keysToRevalidate: [
			`${OFFERS_SETTINGS_API_LINKS.GET_OFFER_LETTERS}`,
			OFFERS_SETTINGS_API_LINKS.EDIT_OFFER_LETTER.replace(
				'{id}',
				offerLetterId as string
			)
		]
	});
};

export const revalidateOfferLettersList = async ({
	queryString
}: {
	queryString?: string;
}): Promise<void> => {
	mutate(`${OFFERS_SETTINGS_API_LINKS.GET_OFFER_LETTERS}${queryString}`);
};
