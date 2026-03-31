'use client';

import React, {use} from 'react';
import {AgencyDetails} from '@agency/_lib/components/agency-details';

const AgencyEmployeesPage = (props: {params: Promise<{agencyId: string}>}): React.ReactElement => {
	const params = use(props.params);
	const agencyId = params['agencyId'];

	return <AgencyDetails agencyId={agencyId} />;
};

export default AgencyEmployeesPage;
