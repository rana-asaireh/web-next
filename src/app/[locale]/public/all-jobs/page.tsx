import React, {use} from 'react';
import AllJobsPublicWrapper from '@public-module/_lib/components/all-jobs-public-list/all-jobs-public-wrapper';

const AllPublicJobs = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);

	return <AllJobsPublicWrapper searchParams={searchParams} />;
};

export default AllPublicJobs;
