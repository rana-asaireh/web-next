'use client';

import {ReactNode} from 'react';
import CreateOfferLetterForm from '@settings/_lib/components/offer-letters/submit-offer-letter/create-offer-letter-form';
import {Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {OFFERS_SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import OfferLetterSubmitLoading from '@settings/_lib/components/offer-letters/offer-letter-submit-loading';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';

const AddOfferLetter = (): ReactNode => {
	const t = useTranslations('offer_letters');
	const {isLoading} = useKbFetch<{name: string}[]>({
		url: `${OFFERS_SETTINGS_API_LINKS.GET_OFFER_LETTERS_VARIABLES}`
	});

	return (
		<Stack gap="lg">
			<Flex>
				<KbBack
					title={t('add_new_offer_letter')}
					route={OFFER_SETTINGS_ROUTES.OFFER_LETTERS}
				/>
			</Flex>
			{!isLoading && <CreateOfferLetterForm />}
			{isLoading && <OfferLetterSubmitLoading />}
		</Stack>
	);
};

export default AddOfferLetter;
