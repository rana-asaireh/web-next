import React, {use} from 'react';
import {AgencyDetails} from '@agency/_lib/components/agency-details';

const PendingApplicationsPage = (props: {params: Promise<{agencyId: string}>}): React.ReactElement => {
	const params = use(props.params);
	const agencyId = params.agencyId;

	return <AgencyDetails agencyId={agencyId} />;
};

export default PendingApplicationsPage;
