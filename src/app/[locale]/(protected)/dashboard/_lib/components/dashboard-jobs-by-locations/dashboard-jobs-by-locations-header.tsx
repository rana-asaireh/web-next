'use client';

import DashboardFilterLocation from '@dashboard/_lib/components/dashboard-filter-location/dashboard-filter-location';
import {useDashboardJobsByLocations} from '@dashboard/_lib/hooks/use-dashboard-jobs-by-locations';

const DashboardJobsByLocationsHeader = ({isLoading}: {isLoading: boolean}): React.ReactNode => {
	const {jobsByLocationsHeaderInputData} = useDashboardJobsByLocations();

	return <DashboardFilterLocation isLoading={isLoading} defaultInputData={jobsByLocationsHeaderInputData || {}} />;
};

export default DashboardJobsByLocationsHeader;
