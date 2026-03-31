import React, {use} from 'react';
import {AgencyDetails} from '@agency/_lib/components/agency-details';
import {IAgencyIdProps} from '@agency/_lib/models/shared-applications.interface';

const PendingApplicationsPage = (props: {params: Promise<IAgencyIdProps>}): React.ReactElement => {
	const params = use(props.params);
	const agencyId = params.agencyId;

	return <AgencyDetails agencyId={agencyId} />;
};

export default PendingApplicationsPage;
