import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IAgency} from '@agency/_lib/models/agency.interface';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';

export const useAgencyDetails = ({
	agencyId,
	router
}: {
	agencyId: string;
	router: AppRouterInstance;
}): {
	agency: IAgency | null;
	handleChangeTab: ({value}: {value: string}) => void;
} => {
	const {data: agency} = useKbFetch<IAgency>({
		url: AGENCY_APIS.GET_BY_ID({agencyId})
	});
	const handleChangeTab = ({value}: {value: string}) => {
		const basePath = `/admin/agency/details/${agencyId}`;
		// when build the pages we need to make a switch case for each tab to push the right path
		router.push(`${basePath}${value}`);
	};

	return {agency: agency || null, handleChangeTab};
};
