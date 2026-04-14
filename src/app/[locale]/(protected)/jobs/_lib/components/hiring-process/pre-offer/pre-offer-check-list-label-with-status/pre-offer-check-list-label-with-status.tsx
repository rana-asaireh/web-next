import React, {ReactNode} from 'react';
import {Group, InputLabel} from '@mantine/core';
import PreOfferStatus from '@jobs/_lib/components/hiring-process/pre-offer/pre-offer-status/pre-offer-status';
import {PRE_OFFER_STATUS} from '@jobs/_lib/constants/constants';

const PreOfferCheckListLabelWithStatus = ({
	label,
	required,
	status
}: {
	label: string;
	required?: boolean;
	status?: keyof typeof PRE_OFFER_STATUS;
}): ReactNode => {
	return (
		<Group justify="space-between">
			<InputLabel required={required} fz="md">
				{label}
			</InputLabel>
			<PreOfferStatus status={status}></PreOfferStatus>
		</Group>
	);
};

export default PreOfferCheckListLabelWithStatus;
