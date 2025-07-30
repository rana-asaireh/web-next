import {IOfferLetter} from '@settings/_lib/components/offer-letters/models/offer-letter.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {OFFERS_SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {FieldValues, UseFormSetValue} from 'react-hook-form';
import {useEffect} from 'react';

const useOfferLetters = ({
	setValue,
	selectedOfferLetterId
}: {
	setValue?: UseFormSetValue<FieldValues>;
	selectedOfferLetterId?: string;
}): {
	handleSelectedOfferLetter: ({
		offerLetterContent
	}: {
		offerLetterContent?: string;
	}) => void;
} => {
	const {data} = useKbFetch<IOfferLetter>({
		url: `${OFFERS_SETTINGS_API_LINKS.GET_OFFER_LETTER}`.replace(
			'{id}',
			selectedOfferLetterId as string
		),
		shouldHitApi: !!selectedOfferLetterId
	});

	useEffect(() => {
		if (data) {
			handleSelectedOfferLetter({
				offerLetterContent: data?.content || ''
			});
		}
	}, [data]);

	const handleSelectedOfferLetter = ({
		offerLetterContent
	}: {
		offerLetterContent?: string;
	}) => {
		if (!!data && setValue) {
			setValue('offer_letter', offerLetterContent || data?.content);
		}
	};

	return {
		handleSelectedOfferLetter
	};
};

export default useOfferLetters;
