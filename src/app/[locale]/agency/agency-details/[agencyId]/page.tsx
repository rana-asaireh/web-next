'use client';

import React, {use} from 'react';
import {AgencyDetails} from '@agency/_lib/components/agency-details';

const AgencyDetailsPage = (props: {params: Promise<{agencyId: string}>}): React.ReactElement => {
	const params = use(props.params);
	const id = params['agencyId'];

	return <AgencyDetails agencyId={id} />;
};
export default AgencyDetailsPage;
