import React, {use} from 'react';
import {AgencyDetails} from '@agency/_lib/components/agency-details';

interface IPageParams {
	agencyId: string;
}

/**
 * Completed Shared Applications Page
 * Displays list of completed shared applications for an agency
 */
const CompletedApplicationsPage = (props: {params: Promise<IPageParams>}): React.ReactElement => {
	const params = use(props.params);
	const agencyId = params.agencyId;

	return <AgencyDetails agencyId={agencyId} />;
};

export default CompletedApplicationsPage;
