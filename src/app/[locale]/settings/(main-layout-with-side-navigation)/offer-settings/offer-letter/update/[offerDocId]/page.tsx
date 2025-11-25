'use client';

import React, {use} from 'react';
import {OfferLetterForm} from '@settings/_lib/components/offer-settings/offer-letter/offer-letter-form';

const UpdateOfferLetterPage = (props: {
	params: Promise<{offerDocId: string}>;
}): React.ReactElement => {
	const params = use(props.params);
	const id = params['offerDocId'];

	return <OfferLetterForm id={id} />;
};

export default UpdateOfferLetterPage;
