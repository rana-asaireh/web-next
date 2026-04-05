import {AgencyDetails} from '@agency/_lib/components/agency-details';
import {use} from 'react';

const SharedDocumentsPage = (props: {params: Promise<{agencyId: string}>}): React.ReactElement => {
	const params = use(props.params);
	const agencyId = params.agencyId;

	return <AgencyDetails agencyId={agencyId} />;
};
export default SharedDocumentsPage;
