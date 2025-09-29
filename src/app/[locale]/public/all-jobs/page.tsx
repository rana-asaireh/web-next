import React, {use} from 'react';
import AllJobsPublicWrapper from '@public-module/_lib/components/all-jobs-public-list/all-jobs-public-wrapper';
import DropdownStatusSearch from '../../(theme)/_lib/components/dropdown-status-search/dropdown-status-search';

const AllPublicJobs = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);

	return (
		<>
			<DropdownStatusSearch revalidateApiKey="" />
			<AllJobsPublicWrapper searchParams={searchParams} />;
		</>
	);
};

export default AllPublicJobs;
