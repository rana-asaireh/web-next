import {ReactNode} from 'react';
import OfferRequisitionWrapper from '@settings/_lib/components/offer-settings/offer-requisition/offer-requisition-wrapper';
import {Box} from '@mantine/core';

const OfferRequisitionPage = (): ReactNode => {
	return (
		<Box px="md">
			<OfferRequisitionWrapper />
		</Box>
	);
};

export default OfferRequisitionPage;
