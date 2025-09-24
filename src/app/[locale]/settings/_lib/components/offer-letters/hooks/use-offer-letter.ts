import {useState} from 'react';
import {useParams, useRouter} from 'next/navigation';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {OFFERS_SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {
	IOfferLetter,
	IOfferLetterPayload
} from '../models/offer-letter.interface';
import {
	revalidateOfferLettersList,
	revalidateOfferLettersListByKeys
} from '@settings/_lib/utils/offer-letters';
import {useError} from '@bloovo/web-core/hooks';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';

const useOfferLetter = ({
	t
}: {
	t: ITranslateFunction;
}): {
	offerLetter: IOfferLetter | undefined;
	error: Errors | null;
	loadingOfferLetter: boolean;
	loadingSubmit: boolean;
	submitOfferLetter: ({
		payload
	}: {
		payload: IOfferLetterPayload;
	}) => Promise<void>;
	deleteRestoreOfferLetter: ({
		offerLetterId,
		restore,
		queryString
	}: {
		offerLetterId: string;
		restore?: boolean;
		queryString?: string;
	}) => Promise<void>;
} => {
	const params = useParams();
	const offerLetterId = params['offerLetterId'] as string;
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const {data, isLoading} = useKbFetch<IOfferLetter>({
		url: `${OFFERS_SETTINGS_API_LINKS.GET_OFFER_LETTER}`.replace(
			'{id}',
			offerLetterId
		),
		shouldHitApi: !!offerLetterId
	});

	const submitOfferLetter = async ({
		payload
	}: {
		payload: IOfferLetterPayload;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			const response = await kbFetch<IOfferLetter>(
				offerLetterId
					? OFFERS_SETTINGS_API_LINKS.EDIT_OFFER_LETTER.replace(
						'{id}',
							offerLetterId as string
					)
					: OFFERS_SETTINGS_API_LINKS.CREATE_OFFER_LETTER,
				{
					method: offerLetterId ? 'PUT' : 'POST',
					payload: {
						...payload
					}
				}
			);

			if (response) {
				await revalidateOfferLettersListByKeys({offerLetterId});
				router.push(OFFER_SETTINGS_ROUTES.OFFER_LETTERS);
			}
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setLoading(false);
		}
	};

	const deleteRestoreOfferLetter = async ({
		offerLetterId,
		restore = false,
		queryString
	}: {
		offerLetterId: string;
		restore?: boolean;
		queryString?: string;
	}): Promise<void> => {
		try {
			await kbFetch(
				`${OFFERS_SETTINGS_API_LINKS.DELETE_OFFER_LETTER.replace('{id}', offerLetterId)}?restore=${restore}`,
				{
					method: 'DELETE'
				}
			);
			await revalidateOfferLettersList({queryString});
			showSuccessToast({
				title: restore ? t('restored_title') : t('deleted_title'),
				message: restore
					? t('offer_letter_restored')
					: t('offer_letter_deleted')
			});
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	return {
		offerLetter: data,
		error,
		loadingOfferLetter: isLoading,
		loadingSubmit: loading,
		submitOfferLetter,
		deleteRestoreOfferLetter
	};
};

export default useOfferLetter;
